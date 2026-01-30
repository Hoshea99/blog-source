---
title: 1001_python基础_前言
date: 2026-01-29 11:29:41
categories: python
---

从这篇前言开始，记录一下python的学习过程。从应用角度出发，尽量学习的完整一点。

<!--more-->

# 与C++的不同之处

由于我之前一直写的是C++，所以我从与C++的对比开始进行学习。

## 运行机制

- python是解释型，代码由解释器一行一行地翻译成机器码并执行。翻译过程会耗费时间。
- C++是编译型，代码在运行前必须通过编译器整体转换成机器码（二进制文件）。

## 内存管理

- python有自动垃圾回收机制
- C++需要手动管理内存

## 类型

- python是动态强类型，变量不需要声明类型

  ```python
  x = 10
  x = "Hi"
  ```

- C++需要声明类型

# demo程序

```python
# test_start.py

def demonstrate_python_power():
    # 1. 动态类型：不需要 int a = 10;
    message = "Hello, Python world!"
    version = 3.10
    
    print(f"--- {message} ---")
    print(f"Running on Python version: {version}")

    # 2. 列表 (类似 std::vector)，但可以存放不同类型
    my_list = ["C++", "Python", 2026, True]
    my_list.append("Linux") # 类似 push_back
    
    print("\n[List Iteration]")
    for item in my_list:
        print(f"Item: {item} (Type: {type(item).__name__})")

    # 3. 字典 (类似 std::map)，非常高效
    user_profile = {
        "experience": "2 years",
        "primary_lang": "C++",
        "learning": "Python"
    }
    
    print("\n[Dictionary Access]")
    print(f"User is moving from {user_profile['primary_lang']} to {user_profile['learning']}")

if __name__ == "__main__":
    # 这是 Python 的程序入口习惯，类似 C++ 的 int main()
    demonstrate_python_power()
```

这里主要要看的是这几点：

- 动态类型

  ```python
  message = "Hello, Python world!"
  version = 3.10
  
  print(f"--- {message} ---")
  print(f"Running on Python version: {version}")
  ```

  > 这里需要注意的是，f"Running on Python version: {version}"，这类字符串，加上f后就代表里面可以用{变量名}去代表变量含义

- 列表、字典如代码所示

# 程序入口

上一节中，最后有这么一段代码：

```python
if __name__ == "__main__":
    # 这是 Python 的程序入口习惯，类似 C++ 的 int main()
    demonstrate_python_power()
```

在 Python 中，每一个 `.py` 文件在运行时，系统都会偷偷给它定义一个内置变量，叫 `__name__`。这个变量的值取决于**你是怎么运行这个文件的**：

- **场景 A：直接运行** 如果你直接在终端输入 `python myscript.py`，那么在这个脚本里，`__name__` 的值就会被自动设为 `"__main__"`。
- **场景 B：被当作模块导入** 如果你在另一个文件里写了 `import myscript`，那么在 `myscript.py` 内部，`__name__` 的值就会变成它的**文件名**（即 `"myscript"`）。

例子：

比如写了个calc.py:

```python
# calc.py
def add(a, b):
    return a + b

# 如果没有 if __name__ == "__main__":
print(f"测试一下加法：1+1={add(1, 1)}")
```

如果在另一个文件 `main.py` 里只想用这个 `add` 函数：

```python
from calc import add
print(add(2, 3))
```

当你运行 `main.py` 时，屏幕上会莫名其妙多出一行：`测试一下加法：1+1=2`。这是因为 `import` 语句本质上会**执行一遍**被导入的文件。

所以解决方法为：

```python
# calc.py 改进版
def add(a, b):
    return a + b

if __name__ == "__main__":
    # 只有当我直接运行 calc.py 时，下面这两行才会执行
    # 如果我是被别人 import 的，__name__ 就不是 "__main__"，这里会被跳过
    print("正在进行内部自测...")
    print(f"测试结果：{add(1, 1)}")
```

