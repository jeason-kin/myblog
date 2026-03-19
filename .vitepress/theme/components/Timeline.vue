<template>
  <div class="timeline-page container">
    <h1 class="page-title">时间线</h1>
    <div class="timeline">
      <div v-for="(item, i) in events" :key="i" class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <time class="timeline-date">{{ item.date }}</time>
          <h3 class="timeline-title">{{ item.title }}</h3>
          <p class="timeline-desc">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const events = [
  { date: '2026', title: '搭建赛博朋克博客', description: '使用 VitePress 构建个人博客，探索前端技术的边界。' },
  { date: '2025', title: '深入全栈开发', description: '学习 Node.js、数据库设计和云部署，完成多个全栈项目。' },
  { date: '2024', title: '开始前端之旅', description: '学习 Vue.js 和 TypeScript，构建第一个 SPA 应用。' },
  { date: '2023', title: '编程启蒙', description: '接触编程，学习 Python 和基础算法，开启技术探索之路。' },
]
</script>

<style scoped>
.timeline-page {
  padding: 6rem 1rem 4rem;
  max-width: 700px;
}

.page-title {
  font-family: var(--font-mono);
  font-size: 2rem;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  text-align: center;
  margin-bottom: 3rem;
}

.timeline {
  position: relative;
  padding-left: 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, var(--neon-cyan), var(--neon-yellow), var(--neon-red));
}

.timeline-item {
  position: relative;
  margin-bottom: 2rem;
}

.timeline-dot {
  position: absolute;
  left: -2rem;
  top: 0.25rem;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--bg-primary);
  border: 2px solid var(--neon-cyan);
  box-shadow: var(--glow-cyan);
}

.timeline-card {
  padding: 1.25rem;
  border: 1px solid #3a4158;
  border-radius: var(--radius);
  background: var(--bg-card);
}

.timeline-date {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--neon-red);
  display: block;
  margin-bottom: 0.5rem;
}

.timeline-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.timeline-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
}
</style>
