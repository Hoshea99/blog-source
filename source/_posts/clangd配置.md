---
title: clangd配置
date: 2026-04-12 09:53:52
categories: linux
---

在使用cursor时，遇到了clangd无法生效的原因，不能快捷跳转代码。在写代码，看代码时造成了很大的困扰，如何解决这个问题呢？

<!--more-->

共有两种解决方法，一种是在cmake时，加上`-DCMAKE_EXPORT_COMPILE_COMMANDS=ON`选项，会自动生成`compile_commands.json`。文件夹。这种方法我还没验证过，可以后续找项目尝试。

还有一种方法，就是利用agent，在根目录生成.clangd文件和compile_flags.txt。这个实测有效。

> 为什么我没有用第一种方法呢？因为我的目录不是一个cmake管理整个项目的结构，是多个项目各有各的cmake，他们都会用到下面的代码文件。这样的话，就都不能在根目录生成了。这样还需要手动去合并。
