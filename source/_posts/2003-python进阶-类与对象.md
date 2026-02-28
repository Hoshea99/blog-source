---
title: 2003-python进阶-类与对象
date: 2026-02-28 09:08:18
categories: python
---

C++中，一个类的内存布局在编译完的时候就定死了，而在python中，类和对象像是一个可以随时往里塞东西的字典。

<!--more-->

- self

  self是C++中的this，但是必须得显式写出。

- 动态属性绑定

  ```python
  class Robot:
      def __init__(self, name):
          self.name = name
  
  r1 = Robot("R2D2")
  # 骚操作来了：C++ 绝无可能
  r1.weapon = "Laser" 
  print(r1.weapon) # 成功输出 Laser
  
  r2 = Robot("C3PO")
  # print(r2.weapon) # 报错！r2 没有这个属性
  ```

- 没有private

  私有是约定，没有强制性规定。一般来说在name前面写单划线。

- 类属性vs实例属性

  ```python
  class Player:
      score_list = []  # 类属性 (类似 C++ static) -> 全局共享
      
      def __init__(self, name):
          self.name = name # 实例属性 -> 每个对象独有
  
  p1 = Player("Alice")
  p2 = Player("Bob")
  
  p1.score_list.append(100) # 修改了共享的列表
  print(p2.score_list)      # 输出 [100]！Bob 莫名其妙多了 100 分
  ```

  `__init__`里面是每个对象独有的，外面是全局共享的，类似C++的static。
