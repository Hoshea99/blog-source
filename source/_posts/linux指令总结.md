---
title: linux指令总结
date: 2026-04-11 20:42:06
categories: linux
---

将日常工作用到的经验记录下来，可以经常看看有没有什么遗忘的。

<!--more-->

# python相关

1. 个人库的安装

   避免污染公司统一的开发环境，我们在pip install后加上--user，我们就可以安装到个人目录`/home/haotian/.local/lib/python3.11/site-packages`下了：

   ```bash
   pip install --user xxx
   ```

2. 使用一些脚本函数

   我之前使用脚本函数，会在脚本下面加上函数的调用，其实不太方便。我们其实可以直接在bash端上调用脚本的函数，例子如下所示：

   ```bash
   haotian@po2:~$ python3
   # 1. 直接从脚本中导入具体的函数
   >>> from daily_conv import get_cmd
   
   # 2. 现在不需要加前缀了，直接调用
   >>> get_cmd()
   'md_conv.ubuntu'
   
   # 3. 如果你想一次性导入所有东西（不推荐在大型项目用，但测试很爽）
   >>> from daily_conv import *
   >>> # 现在 daily_conv 里的所有函数都可以直接用了
   ```

# 文本文件处理

1. 找数据

   ```bash
   grep -r "xxx" ./
   grep "xxx" ./xxx.cpp
   ```

2. 看看一个大型数据文件的几行数据:

   ```python
   tail -f xxx.csv
   head -n 10 xxx.csv
   ```

3. **vim常用操作**

   1. G 翻到最下面
   2. gg翻到最上面
   3. dd删除该行
   4. :10 跳到第十行
   5. /error 向下查找”error“ 
   6. ?error 向上查找“error”
   7. ctrl b 往回翻页 ctrl f 往后翻页
   8. u 撤销一次最近改动
   9. o在当前行下方新开一行，并进入插入模式
   10. x 删除当前光标字符
   11. yy 复制当前行（等效于y1y   y3y就是复制本行到下面共三行，配合p使用复制）
   12. p粘贴到下一行
   13. dG从当前行删除到文件末尾
   14. 0 移动到当前行首 ^移动到当前行有数据的那个字符
   15. $移动到当前行尾

# gdb

这里讲讲用到的地方

- 设置代码路径

  一般来说，在本机编译并调试是不需要设置路径的，源码的绝对路径已经硬编码进了调试信息中。或者如果在源码根目录下启动的gdb，也是不需要设置路径的。

  但是，如果是异地编译，即在A机器上编译，在B机器上调试，那么则需要进行设置路径：

  ```bash
  directory ./
  ```

- 设置断点

  如果你想设置的断点的文件，是正在运行的这个文件上，那么就直接

  ```bash
  b 10 #行号
  ```

  如果你在程序目前执行在A文件上，但是你想在B文件上打个断点，则需要

  ```bash
  b "xxx.cpp" 10
  ```

- 设置条件断点

  - 断点还没打上

    ```bash
    b 10 if temp == 10 || temp == 11
    ```

  - 断点已经打上了

    ```bash
    condition 3 temp == 10 || temp == 11
    ```

- 看看当前断点信息/删除断点

  ```bash
  i b
  d 3
  ```

- 看字节数据

  ```bash
  x /32xb addr
  ```

  `/32xb`的意思是，32是看32位，x看十六进制，b是以字节为单位

# tmux

使用mutex

- 新建

  `tmux new -s work`

- 离开 

  `Ctrl + b` 然后按 `d` (Detach)

- 查看对话

  `tmux ls`

- 重连对话

  `tmux a -t work`

- 关闭对话

  `tmux`里输入exit

- 分屏

  **水平分屏**（左右）：`Ctrl + b` 然后按 `%`

  **切换到左侧窗格**（如果没在左边）：`Ctrl + b` 然后按 `左方向键`

  **垂直分屏**（上下）：`Ctrl + b` 然后按 `"`

  **切换到右侧窗格**：`Ctrl + b` 然后按 `右方向键`

  **垂直分屏**（上下）：`Ctrl + b` 然后按 `"`

# 同步数据

- colo传psdc

  rsync -avzP ./* zx_dce3:/home/fts/tools

- colo传colo

  scp -3 userA@RemoteA:/path/to/file userB@RemoteB:/path/to/destination
