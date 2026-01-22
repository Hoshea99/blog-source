---

title: enable_if和void_t
date: 2025-12-20 15:25:02
categories: cpp
---

C++模版中有一个很重要的特性：SFINAE，即替换失败并非错误。在函数头或者模版参数列表（并非函数体中）发生了语法无效的问题，编译期不会停止，而是会将这个模版从候选中移除。

除去之前已经讲过的Concept，我们这里重点研究一下enable_if和void_t，这两个特性有很多细节需要搞明白。

<!--more-->

# enable_if

首先研究enable_if,下文是一个例子：

```cpp
#include <iostream>
#include <type_traits>

// 只有当 T 是整数时，这个模板才有效
template <typename T>
typename std::enable_if<std::is_integral<T>::value, void>::type
print_it(T t) {
    std::cout << "Integer: " << t << std::endl;
}

// 只有当 T 是浮点数时，这个模板才有效
template <typename T>
typename std::enable_if<std::is_floating_point<T>::value, void>::type
print_it(T t) {
    std::cout << "Float: " << t << std::endl;
}

int main() {
    print_it(10);    // 匹配第一个，第二个替换失败（SFINAE）
    print_it(3.14);  // 匹配第二个，第一个替换失败（SFINAE）
    // print_it("hi"); // 报错：所有模板都替换失败
}
```

我们来分析一下，这段代码和普通代码有啥区别：

其实就是在模版参数列表中，加了这么一句：

`typename std::enable_if<std::is_integral<T>::value, void>::type`

这句是什么意思呢？我们先讲一下enable_if的源码级大致逻辑：

```cpp
// 1. 通用模板：没有成员 type
template<bool B, typename T = void>
struct enable_if {};

// 2. 偏特化版本：只有当第一个参数为 true 时，才有成员 type
template<typename T>
struct enable_if<true, T> {
    typedef T type;
};
```

其实就是，如果std::is_integral<T>::value为True时，enable_if就会跳到下面一个版本，此时就会有type。如果有type，那么`::type`就替换成功了。就会走下面一个偏特化版本。



如果深究一下，为什么std::is_integral<T>::value在传入参数类型为integer的时候为true呢？

这是因为：

```cpp
// 1. 基础工具：存储一个编译期常量
template <typename T, T v>
struct integral_constant {
    static constexpr T value = v; // 这就是 value 的由来
    typedef T value_type;
    typedef integral_constant<T, v> type;
};

// 2. 定义 true_type 和 false_type
typedef integral_constant<bool, true>  true_type;
typedef integral_constant<bool, false> false_type;
```

类似is_integral本质上是一个结构体，他们都继承自一个基础模版类。而存在有特化版本的：

```cpp
typedef integral_constant<bool, true>  true_type;
typedef integral_constant<bool, false> false_type;
```

所以，is_integal<T>其实也是一个偏特化：

```cpp
// 默认版本：认为所有类型都不是浮点型
template <typename T>
struct is_floating_point : false_type {}; 

// 特化版本：显式指定哪些类型是浮点型
template <> struct is_floating_point<float>       : true_type {};
template <> struct is_floating_point<double>      : true_type {};
template <> struct is_floating_point<long double> : true_type {};
```

**这里我们发现，enable_if比较适合做是还是否的SFINAE的判断。**

# void_t

我们其实还有一个需求，即我们想分辨传入的对象类型是否有某个方法。这种需求适合使用void_t去实现，void_t本身其实很简单：

```cpp
template<typename...>
using void_t = void;
```

即，无论你传给他几个模版参数，他都会给你变成void类型。他的核心逻辑就是，如果我能成功把一堆表达式变成void，那就说明这些表达式合法。具体举例如下：

```cpp
//失败版本
template <typename T, typename = void>
struct has_member : std::false_type {};
//偏特化版本
template <typename T>
struct has_member<T, std::void_t<  /* 这里写你要探测的表达式 */  >> 
    : std::true_type {};
```

上面的例子就是说，如果替换成，就继承true_type，否则就是false_type。跟上一章一样，value分为true和false。这里来举具体实际例子：

```cpp
template <typename T, typename = void>
struct has_name : std::false_type {};

template <typename T>
struct has_name<T, std::void_t<decltype(std::declval<T>().name)>> 
    : std::true_type {};

// 使用：
struct Person { std::string name; };
struct Dog { int age; };

static_assert(has_name<Person>::value); // true
static_assert(!has_name<Dog>::value);    // false
```

只要是阅读了前文的分析，上面的例子很容易理解，这里讲一下decltype(std::declval<T>().name)的代码：

> 在模板编程中，我们经常遇到一个尴尬：我想写 `T().name` 来探测类型，但 **`T` 可能没有默认构造函数**（比如它只有带参数的构造函数 `T(int x)`）。这时候直接写 `T()` 编译器会报错。
>
> **`std::declval<T>()` 的作用就是：** 告诉编译器“假设我这里有一个 `T` 类型的对象”。
>
> - 它**不需要**构造函数。
> - 它**不会**真的创建对象（不会占用内存，也不会运行）。
> - 它只能用在“**不求值语义**”（Unevaluated Context）中，比如 `sizeof` 或 `decltype`。

**我们可以发现 void_t更适合去判断是否存在某个成员**



最后用gemini的一个比喻进行总结：

>**`std::enable_if`** 是一个 **门卫**：他手里有一张名单（布尔值），名单上有你你就进，没有你就不让进。
>
>**`std::void_t`** 是一个 **体检医生**：他会让你做一套动作（表达式）。如果你能做出来，他就给你盖个“通过”的章（`void`）；如果你做不出来，他就摇摇头。
