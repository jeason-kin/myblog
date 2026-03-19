<template>
  <section class="hero">
    <div class="hero-content">
      <h1 class="hero-title">CyberBlog</h1>
      <p class="hero-subtitle">探索代码与思想的赛博空间</p>
      <a href="#posts" class="hero-cta">浏览文章 ↓</a>
    </div>
    <div class="hero-grid"></div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 212, 200, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 200, 0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
}

.hero-content {
  text-align: center;
  z-index: 1;
  padding: 0 1rem;
}

.hero-title {
  font-family: var(--font-mono);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  margin-bottom: 1rem;
  letter-spacing: 0.05em;
}

.hero-subtitle {
  font-size: 1rem;
  color: var(--text-secondary);
  margin-bottom: 2rem;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.hero-cta {
  display: inline-block;
  padding: 0.75rem 2rem;
  border: 1px solid var(--neon-cyan);
  border-radius: var(--radius);
  color: var(--neon-cyan);
  font-family: var(--font-mono);
  font-size: 0.9rem;
  text-decoration: none;
  transition: box-shadow var(--transition), background var(--transition);
}

.hero-cta:hover {
  box-shadow: var(--glow-cyan);
  background: rgba(0, 212, 200, 0.1);
  text-shadow: none;
}

@media (min-width: 768px) {
  .hero-title { font-size: 3.5rem; }
  .hero-subtitle { font-size: 1.25rem; }
}

@media (min-width: 1024px) {
  .hero-title { font-size: 4.5rem; }
}
</style>
