---
title: 1004-python基础-函数
date: 2026-01-30 11:19:25
categories: python
---

这章节讲一下python中函数比较特别的地方

<!--more-->

# 基础语法

python函数不需要声明类型，也不需要显式return。

```cpp
def greet(name):
    return f"Hello, {name}!"
```

# 特殊用法

## 默认参数

和C++大致相同：

```python
def greet(name, msg="你好"):
    print(f"{name}，{msg}")

greet("张三")           # 输出: 张三，你好
greet("李四", "吃了吗") # 输出: 李四，吃了吗
```

不同的地方是调用函数时，可以不按顺序传参，指定名字就行：

```python
def describe_pet(name, species="狗", age=3):
    print(f"这是一只{age}岁的{species}，名字叫{name}")

# 我只想改 age，不想改 species，在 C++ 里很难办到
# 在 Python 里直接指定即可：
describe_pet(name="旺财", age=5)
```

## 不定长参数

不定长参数在python中分为两种，一种打包成元组，一种打包成字典。

- `*args` 元组

  ```python
  def sum_everything(*args):
      # args 此时是一个元组，比如 (1, 2, 3)
      return sum(args)
  
  print(sum_everything(1, 2, 3, 4, 5)) # 结果: 15
  ```

- `**kwargs`字典

  双星号 `**` 告诉 Python：“把那些带着名字（key=value）的参数全塞进一个叫 `kwargs` 的**字典（Dict）**里。”

  ```python
  def print_profile(**kwargs):
      # kwargs 此时是一个字典，比如 {"name": "Gemini", "age": 2}
      for key, value in kwargs.items():
          print(f"{key}: {value}")
  
  print_profile(name="张三", job="医生", city="上海")
  ```

- 合体使用

  ```python
  def universal_wrapper(*args, **kwargs):
      print("准备开始执行...")
      # 这里的 * 和 ** 是“解包”的意思，把箱子拆开传给下一个函数
      result = some_other_function(*args, **kwargs)
      print("执行结束。")
      return result
  ```

- 如何将列表或者字典的数据传给这种包含不定长参数的函数呢

  ```python
  def add(*args):
      return sum(args)
  
  nums = [1, 2, 3]
  print(add(*nums))
  ```

  ```python
  def create_user(**kwargs):
      print(f"函数内部收到的 kwargs 是: {kwargs}")
  
  user_info = {"name": "王小二", "age": 25}
  
  # 正确写法：加 ** 进行解包
  create_user(**user_info)  
  # 相当于调用：create_user(name="王小二", age=25)
  ```

# 成员作用域

```python
if True:
    temp_var = "我在 C++ 里会死，在 Python 里活得好好的"

print(temp_var)  # 可以打印
```

在 Python 中，只有**模块（file）**、**类（class）**和**函数（def/lambda）**才会产生新的作用域。普通的缩进块（if/for/while）是拦不住变量的。
