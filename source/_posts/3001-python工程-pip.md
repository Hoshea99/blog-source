---
title: 3001-python工程-pip
date: 2026-02-27 10:05:25
categories: python
---

项目 A 需要 Django 2.0，项目 B 需要 Django 3.0。如果不隔离，环境会瞬间崩溃。所以大型项目一般都用各自的python环境。

<!--more-->

```bash
# 1. 创建虚拟环境 (类似建一个沙盒)
python -m venv .venv

# 2. 激活它 (从此你的 pip 就在沙盒里操作了)
source .venv/bin/activate  # Linux/Mac
.venv\Scripts\activate     # Windows

# 3. 安装库并记录 (类似生成一份依赖清单)
pip install requests
pip freeze > requirements.txt
```

或者直接

```bash
# 不激活环境，直接指定路径运行
./.venv/bin/python3 xx.py
```

