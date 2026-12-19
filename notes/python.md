---
tag: Python
date: 2026-12-19
---
# Python 基础：列表与字典的常用操作

如何统计一周里每门课花了多少时间？每次学习都记一条记录，周末再按课程汇总。这里正好能用上列表和字典。

## 先用列表保存顺序

列表里的记录可以重复。下面两次 Python 练习发生在不同时间，都要保留。

```python
sessions = [("Python", 25), ("英语", 20)]
sessions.append(("Python", 15))

print(sessions[0])    # ('Python', 25)
print(sessions[-1])   # ('Python', 15)
print(sessions[:2])   # 前两次记录
```

切片 `[:2]` 取下标 0 和 1，不包含右端点 2。要得到最后两条记录，可以写成 `sessions[-2:]`。

## 再用字典合并同名课程

每个课程名对应一个累计分钟数。第一次遇到这个名字时，用 `get` 把已有时长当成 0。

```python
minutes = {}
for subject, duration in sessions:
    minutes[subject] = minutes.get(subject, 0) + duration

print(minutes)  # {'Python': 40, '英语': 20}
```

| 需要回答的问题 | 写法 | 结果 |
| --- | --- | --- |
| 一共学了几次？ | `len(sessions)` | 3 |
| 涉及几门课？ | `len(minutes)` | 2 |
| 总时长是多少？ | `sum(minutes.values())` | 60 |

## 练习

把 `("英语", 10)` 加进列表，重新运行汇总代码。英语应当变成 30 分钟，总时长应当变成 70 分钟。接着试着找出用时最多的课程。

> 提示：`max(minutes, key=minutes.get)` 会按字典中的值比较键。空字典需要单独处理。
