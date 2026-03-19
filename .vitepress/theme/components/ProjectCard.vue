<template>
  <div class="projects-page container">
    <h1 class="page-title">项目展示</h1>
    <div class="card-grid">
      <div v-for="project in projects" :key="project.name" class="project-card">
        <h3 class="project-name">{{ project.name }}</h3>
        <p class="project-desc">{{ project.description }}</p>
        <div class="project-tech">
          <span v-for="tech in project.tech" :key="tech" class="tech-tag">{{ tech }}</span>
        </div>
        <a v-if="project.link" :href="project.link" target="_blank" rel="noopener" class="project-link">
          查看项目 →
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const projects = [
  {
    name: 'CyberBlog',
    description: '基于 VitePress 的赛博朋克风格个人博客，你正在看的就是它。',
    tech: ['Vue 3', 'VitePress', 'TypeScript'],
    link: 'https://github.com'
  },
  {
    name: '示例项目 Alpha',
    description: '一个用于演示的全栈 Web 应用，包含用户认证和数据可视化。',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    link: 'https://github.com'
  },
  {
    name: '示例项目 Beta',
    description: '命令行工具集，用于自动化日常开发工作流。',
    tech: ['Python', 'Click', 'Docker'],
    link: 'https://github.com'
  }
]
</script>

<style scoped>
.projects-page {
  padding: 6rem 1rem 4rem;
}

.page-title {
  font-family: var(--font-mono);
  font-size: 2rem;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  text-align: center;
  margin-bottom: 3rem;
}

.project-card {
  padding: 1.5rem;
  border: 1px solid #3a4158;
  border-radius: var(--radius);
  background: var(--bg-card);
  transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition);
}

.project-name {
  font-family: var(--font-mono);
  font-size: 1.125rem;
  color: var(--neon-red);
  margin-bottom: 0.75rem;
}

.project-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-bottom: 1rem;
}

.tech-tag {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  padding: 2px 8px;
  border: 1px solid var(--neon-purple);
  border-radius: 3px;
  color: var(--neon-purple);
}

.project-link {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--neon-cyan);
  text-decoration: none;
  transition: text-shadow var(--transition);
}

.project-link:hover {
  text-shadow: var(--glow-cyan);
}
</style>
