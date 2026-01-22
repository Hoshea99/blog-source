---
title: 理解Cmake构建逻辑与demo测试
date: 2025-12-25 17:11:31
categories: cpp
---

学习一下基本的cmake语法

<!--more-->

# 核心逻辑

cmake的核心逻辑指令其实就几个：

> project()
>
> add_executable()或者add_library
>
> target_include_directories()
>
> target_link_libraries()

根据这个核心逻辑，我们可以用一个简单的例子来验证：

例子的代码结构：

> project_root/                 <-- 你运行 cmake 命令的地方 (Top Level)
> ├── CMakeLists.txt            <-- 你上面写的这份文件
> ├── math_test/                
> │   └── test_math.cpp         <-- 源文件在这里
> └── math_library/             
>     ├── include/              
>     │   └── math_utiles.h     <-- 头文件在这里
>     └── lib/                  
>         └── libmath_shared.so <-- 已经编好的动态库在这里

所以我们的Cmake应该怎么写呢？

```cmake
cmake_minimum_required(VERSION 3.10)
project(MathTest)
set(CMAKE_CXX_STANDARD 11)

set(SOURCES "math_test/test_math.cpp")
add_executable(test "${SOURCES}")

target_include_directories(test PRIVATE "math_library/include")
target_link_libraries(test PRIVATE "math_library/lib/libmath_shared.so")
```

# 提升

简单的工程，几行代码就干完了，我们现在看一个稍微复杂一点的工程：

> SuperProject/
> ├── CMakeLists.txt              # 顶层：全局配置
> ├── modules/                    # 存放所有功能模块
> │   ├── math/
> │   │   ├── include/math.h
> │   │   ├── src/math.cpp
> │   │   └── CMakeLists.txt      # 数学库的构建定义
> │   └── string_util/
> │       ├── include/str_util.h
> │       ├── src/str_util.cpp
> │       └── CMakeLists.txt      # 字符串库的构建定义
> └── app/
>     ├── main.cpp
>     └── CMakeLists.txt          # 主程序的构建定义

可以看到，这个工程有两个模块，两个模块分别是数学库和string库，还有一个主程序的工程，最后最顶层把所有的都构建起来。

- 所以我们先写最顶层的全局配置Cmake

  ```cmake
  cmake_minimum_required(VERSION 3.10)
  project(superproject)
  set(CMAKE_CXX_STANDARD 17)
  
  add_subdirectory(modules/math)
  add_subdirectory(modules/string_util)
  add_subdirectory(app)
  
  ```

  除了最开始的三行，下面都是设置子目录，串联所有零件。

- 然后我们开始写最底层的math库

  ```cmake
  # modules/math/CMakeLists.txt
  add_library(math_mod STATIC src/math.cpp)
  
  # PUBLIC 使得 app 链接 math_mod 后，不需要再写 target_include_directories
  target_include_directories(math_mod PUBLIC "${CMAKE_CURRENT_SOURCE_DIR}/include")
  ```

  这是编了个静态库，然后连接头文件时，使用了PUBLIC，意思是app后面引用这个库时用到了这些头文件，不用在链接了。

- string_utl省略

- app

  ```cmake
  # app/CMakeLists.txt
  add_executable(my_app main.cpp)
  
  # 只需要链接库名，头文件路径会自动“遗传”过来
  target_link_libraries(my_app PRIVATE math_mod str_mod)
  ```

  这里链接这两个lib库，并没有写路径，因为是一个cmake工程下的。
