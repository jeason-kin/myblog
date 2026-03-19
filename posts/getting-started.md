---
title: VitePress 博客搭建指南
date: 2026-03-18
tags: [VitePress, Vue, 教程]
categories: [教程]
description: 从零开始搭建一个基于 VitePress 的个人博客，包含自定义主题、Markdown 扩展和 GitHub Pages 部署。
---

# VitePress 博客搭建指南

本文介绍如何从零搭建一个 VitePress 博客。

## 初始化项目

首先创建项目并安装依赖：

```bash
mkdir my-blog && cd my-blog
npm init -y
npm install vitepress vue --save-dev
```

## 项目结构

```
my-blog/
├── .vitepress/
│   ├── config.ts
│   └── theme/
│       ├── index.ts
│       └── Layout.vue
├── posts/
│   └── hello-world.md
├── index.md
└── package.json
```

## 自定义主题

VitePress 支持完全自定义主题。创建 `.vitepress/theme/index.ts`：

```typescript
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    // 注册全局组件
  }
} satisfies Theme
```

## 部署到 GitHub Pages

创建 `.github/workflows/deploy.yml` 配置自动部署：

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci && npm run build
```

## 总结

VitePress 是搭建技术博客的理想选择：

- 原生 Markdown 支持
- Vue 组件可直接在 Markdown 中使用
- 构建速度快，输出纯静态文件
- 部署简单，GitHub Pages 免费托管

Happy coding!
