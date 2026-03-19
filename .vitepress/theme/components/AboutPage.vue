<template>
  <div class="about-page container">
    <div class="about-header">
      <div class="about-avatar">
        <span class="avatar-placeholder">👤</span>
      </div>
      <h1 class="about-name">Your Name</h1>
      <p class="about-bio">全栈开发者 / 技术爱好者 / 终身学习者</p>
    </div>

    <section class="about-section">
      <h2 class="section-heading">关于我</h2>
      <p>热爱编程和技术，喜欢探索新事物。在这个博客里，我会分享技术文章、生活感悟和项目经验。</p>
    </section>

    <section class="about-section">
      <h2 class="section-heading">技能</h2>
      <div class="skill-tags">
        <span v-for="skill in skills" :key="skill" class="skill-tag">{{ skill }}</span>
      </div>
    </section>

    <section class="about-section">
      <h2 class="section-heading">联系方式</h2>
      <div class="contact-links">
        <a href="https://github.com" target="_blank" rel="noopener" class="contact-link">
          GitHub
        </a>
        <a href="mailto:hello@example.com" class="contact-link">
          Email
        </a>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const skills = [
  'Vue.js', 'TypeScript', 'Node.js', 'Python',
  'React', 'CSS', 'Git', 'Docker',
  'Linux', 'SQL'
]
</script>

<style scoped>
.about-page {
  padding: 6rem 1rem 4rem;
  max-width: 700px;
}

.about-header {
  text-align: center;
  margin-bottom: 3rem;
}

.about-avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  border: 2px solid var(--neon-cyan);
  box-shadow: var(--glow-cyan);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2.5rem;
  background: var(--bg-secondary);
}

.about-name {
  font-family: var(--font-mono);
  font-size: 1.75rem;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  margin-bottom: 0.5rem;
}

.about-bio {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.about-section {
  margin-bottom: 2.5rem;
}

.section-heading {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  color: var(--neon-red);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #3a4158;
}

.about-section p {
  line-height: 1.8;
  color: var(--text-primary);
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 4px 12px;
  border: 1px solid var(--neon-purple);
  border-radius: 4px;
  color: var(--neon-purple);
  transition: box-shadow var(--transition);
}

.skill-tag:hover {
  box-shadow: var(--glow-purple);
}

.contact-links {
  display: flex;
  gap: 1rem;
}

.contact-link {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  padding: 0.5rem 1.25rem;
  border: 1px solid var(--neon-cyan);
  border-radius: var(--radius);
  color: var(--neon-cyan);
  text-decoration: none;
  transition: box-shadow var(--transition), background var(--transition);
}

.contact-link:hover {
  box-shadow: var(--glow-cyan);
  background: rgba(0, 212, 200, 0.1);
  text-shadow: none;
}
</style>
