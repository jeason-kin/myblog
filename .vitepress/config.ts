import { defineConfig } from 'vitepress'
import { terminalPlugin } from './theme/plugins/markdown-terminal'

export default defineConfig({
  title: 'CyberBlog',
  description: '探索代码与思想的赛博空间',
  lang: 'zh-CN',

  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=JetBrains+Mono:wght@400;700&display=swap', rel: 'stylesheet' }],
  ],

  markdown: {
    theme: 'vitesse-dark',
    math: true,
    config: (md) => {
      md.use(terminalPlugin)
    }
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '文章', link: '/posts/' },
      { text: '项目', link: '/projects' },
      { text: '时间线', link: '/timeline' },
      { text: '关于', link: '/about' },
    ]
  }
})
