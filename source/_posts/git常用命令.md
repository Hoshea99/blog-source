---
title: git常用命令
date: 2025-12-25 19:16:06
categories: cpp
---

公司用到的主要是svn图形化界面，这里学习一下git常用指令

<!--more-->

# 流程

我们只讲场景，不空搬代码。

场景：先要把公司代码远程拉下来，然后开发

## 克隆

```bash
# 这会将远程仓库完整下载到本地，并自动创建一个同名文件夹
git clone https://github.com/Company/ProjectName.git

# 进入项目文件夹
cd ProjectName
```

克隆后，记得checkout到main分支并pull

```bash
# 切换到主分支 (通常是 main 或 master)
git checkout main

# 拉取最新改动（防止克隆期间有人推了新代码）
git pull origin main
```

## 开启新分支

```bash
# 创建并切换到一个描述性强的分支名
# 格式通常为：功能/姓名-日期 或 任务号
git checkout -b feature/math-module-yourname
```

## 提交本地仓库

```cpp
# 1. 查看改动了哪些文件
git status

# 2. 暂存改动
git add .

# 3. 提交到本地仓库（写清楚你做了什么）
git commit -m "feat: add square root function to math library"
```

## 提交到远程仓库

```bash
# 将你的分支推送到远程仓库
git push origin feature/math-module-yourname
```

## 发起PR MR

在网页操作
