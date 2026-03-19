<template>
  <footer class="site-footer">
    <div class="footer-line"></div>
    <div class="footer-content">
      <p class="footer-copy">&copy; {{ year }} CyberBlog. All rights reserved.</p>
      <div class="footer-links">
        <a href="https://github.com" target="_blank" rel="noopener">GitHub</a>
        <span class="footer-sep">·</span>
        <a href="mailto:hello@example.com">Email</a>
      </div>
      <p class="footer-powered">Powered by <a href="https://vitepress.dev" target="_blank" rel="noopener">VitePress</a></p>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<style scoped>
.site-footer {
  padding: 2rem 1rem;
  text-align: center;
}

.footer-line {
  width: 80px;
  height: 2px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(90deg, var(--neon-cyan), var(--neon-yellow), var(--neon-red));
  box-shadow: 0 0 8px var(--neon-yellow);
}

.footer-content {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.footer-copy {
  margin-bottom: 0.5rem;
}

.footer-links {
  margin-bottom: 0.5rem;
}

.footer-links a {
  color: var(--text-secondary);
  transition: color var(--transition);
}

.footer-links a:hover {
  color: var(--neon-cyan);
}

.footer-sep {
  margin: 0 0.5rem;
}

.footer-powered {
  font-size: 0.75rem;
}

.footer-powered a {
  color: var(--neon-cyan);
}
</style>
