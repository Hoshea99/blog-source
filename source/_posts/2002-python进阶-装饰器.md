---
title: 2002-python进阶-装饰器
date: 2026-02-27 09:33:24
categories: python
---

在C++中，如果要给100个不同的函数加日志，需要改100处代码。而在python中，可以使用装饰器包壳实现。

<!--more-->

```python
def my_decorator(func):
    def wrapper():
        print("--- 执行前：记录日志 ---")
        func()
        print("--- 执行后：清理现场 ---")
    return wrapper

@my_decorator
def say_hello():
    print("Hello World!")

say_hello()
```

当你写 `@my_decorator` 时，Python 实际上执行了 `say_hello = my_decorator(say_hello)`。现在调用 `say_hello()`，其实是在调用那个 `wrapper` 函数。
