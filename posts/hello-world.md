---
title: Hello World — 欢迎来到赛博空间
date: 2026-03-19
tags: [博客, VitePress, 赛博朋克]
categories: [技术]
description: 这是我的第一篇博客文章，介绍这个赛博朋克风格博客的搭建过程和设计理念。
---

# Hello World — 欢迎来到赛博空间

欢迎来到我的赛博朋克博客！这是第一篇文章，让我来介绍一下这个博客的搭建过程。

## 技术栈

这个博客使用了以下技术：

- **VitePress** — Vue 驱动的静态站点生成器
- **Vue 3** — 渐进式 JavaScript 框架
- **GitHub Pages** — 免费的静态站点托管

## 代码示例

下面是一个简单的 Vue 组件：

```vue
<template>
  <div class="cyber-card">
    <h2>{{ title }}</h2>
    <p>{{ content }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  content: string
}>()
</script>
```

## 数学公式

行内公式：$E = mc^2$

块级公式：

$$
\frac{\partial f}{\partial x} = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

## 设计理念

> 克制是最好的设计。我们只使用两个核心视觉元素：霓虹灯发光效果和终端风格代码块。

这个博客的设计遵循以下原则：

1. **克制优先** — 不堆砌视觉效果
2. **内容为王** — 视觉服务于可读性
3. **移动优先** — 响应式设计

感谢阅读！
