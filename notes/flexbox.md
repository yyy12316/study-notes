---
tag: 前端开发
date: 2026-12-17
---
# CSS 布局笔记：用 Flexbox 对齐元素

一行下载列表通常有三个部分，左边是文件图标，中间放可变长度的文件名，右边放下载按钮。要让长文件名换行，同时保持按钮的大小，可以这样写。

```html
<div class="file">
  <span>PDF</span>
  <span class="name">第一章阅读笔记与课后练习</span>
  <a href="chapter-1.pdf" download>下载</a>
</div>
```

```css
.file {
  display: flex;
  align-items: center;
  gap: 12px;
}
.name {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.file a { flex-shrink: 0; }
```

## 两条轴分别管什么

在从左往右的横排页面上，默认主轴是横向的。`justify-content` 沿主轴分配剩余空间，`align-items` 沿交叉轴对齐子项。把 `flex-direction` 改成 `column` 后，主轴就变成了纵向。

## 排查溢出

1. 把文件名换成很长的一串连续字母。
2. 缩窄窗口，检查下载按钮是否还在可视范围内。
3. 去掉 `min-width: 0` 与 `overflow-wrap: anywhere`，比较文件名的换行行为。

当中间一栏用了 `flex: 1`，它通常会占满剩余空间。这时再设 `justify-content: space-between` 往往看不到明显变化。
