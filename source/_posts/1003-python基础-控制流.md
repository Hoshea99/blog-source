---
title: 1003-python基础-控制流
date: 2026-01-30 10:39:04
categories: python
---

上个章节讲解了基础类型和其他的改动，本章主要描述控制流。在python，控制流的代码量会减少。

<!--more-->

- 条件判断

  ```python
  score = 85
  if score >= 90:
      print("A")
  elif score >= 80:     # 替代 C++ 的 else if
      print("B")
  else:
      print("C")
  ```

  需要注意，冒号不能少，代表下面是同一个逻辑块。缩进推荐永远使用4个空格。只要每行都有缩进，那这些带缩进的行都在if分支里。

- for循环

  索引：(和C++一样左闭右开)

  ```python
  # 相当于 C++: for(int i=0; i<10; i+=2)
  for i in range(0, 10, 2):
      print(i)  # 输出 0, 2, 4, 6, 8
  ```

  遍历容器：

  ```python
  fruits = ["苹果", "香蕉", "橙子"]
  
  # 直接拿取物体，不需要 fruits[i]
  for fruit in fruits:
      print(f"我想吃{fruit}")
  ```

- while循环

  ```python
  count = 5
  while count > 0:
      print(f"倒计时: {count}")
      count -= 1  # 注意：Python 没有 count--
  print("发射！")
  ```

  **需要注意，python没有++自增运算符**
