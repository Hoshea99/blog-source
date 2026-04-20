---
title: git指令
date: 2026-04-12 10:40:48
categories: linux
---

在真实工作环境中，有时候对git操作还是不太熟悉，只会push pull等基础操作。需要进一步学习一些指令。我将通过一个实际例子进行学习。

<!--more-->

当前项目基准分支为main，需求分支为mkt，我基于需求分支拉了个新分支：my_dev。

# 每天的开发流程

- 新建分支并切换分支

  ```bash
  git checkout mkt
  git checkout -b my_dev
  ```

- 同步需求分支

  ```bash
  git checkout mkt
  git pull origin mkt
  ```

- 变基（可选）

  如果mkt有变动，可以把最新改动后的版本作为my_dev的新起点，避免最后合并的时候冲突太多。

  ```bash
  git checkout my_dev
  git rebase mkt_sgx
  ```

  如果遇到冲突，先把冲突解决，再git add . 然后git rebase --continue

- 合并

  ```bash
  git checkout mkt_sgx
  git merge my_dev
  git push origin mkt_sgx
  ```

# 开发中途切换分支

如果开发到一半，我要去main分支处理问题，工作流程如下所示：

```bash
git stash -u  # 此时在my_dev分支，暂存代码，不加-u会不给你存没有版本控制的文件
git checkout main #切换到main分支，此时ide也会自动刷新文件内容
...... # 处理main分支的问题
git checkout my_dev
git stash pop # 把暂存的代码取回来
```

# 需要注意的点

1. **每次切换分支时，都务必记得需要先**`git status`

   原因：如果有未commit的文件，当你`git checkout`到其他分支时，会导致把这个文件也带上。 

   所以遇到这种情况，首先git stash或者git commit

2. 可以在个人开发分支中的.gitignore文件中，把一些二进制文件或者数据文件给屏蔽掉：

   ```plain
   # .gitignore 示例
   *.o
   *.so
   /data/      # 存放行情数据的文件夹
   /logs/      # 运行日志
   build/      # 编译目录
   ```

3. git status看下有哪些改了，如果想看看改了什么，用如下指令：

   ```bash
   git diff apps/common.cmake
   ```

   
