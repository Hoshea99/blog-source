---
title: 2001-python进阶-生成器
date: 2026-02-27 09:29:08
categories: python
---

生成器的作用是读文件时按需读取，但是代码量和一次性读取一样简单，避免了内存爆炸。

<!--more-->

```python
def read_huge_file(file_path):
    with open(file_path) as f:
        for line in f:
            yield line  # 每次只给出一行，不占用额外内存

# 使用时
for line in read_huge_file("big_data.txt"):
    print(line) # 这里的内存占用极低
```

**生成器函数（带 `yield`）：** 运行到 `yield` 时，函数会“暂停”并把值丢出去，**但它会记住执行到了哪一行，所有的局部变量都保存在内存里。** 下次找它要值，它从上次停止的地方继续走。
