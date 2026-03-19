<template>
  <div class="nav-bar">
    <div class="nav-container">
      <a href="/" class="nav-logo">CyberBlog</a>
      <button class="nav-toggle" @click="isOpen = !isOpen" aria-label="Toggle menu">
        <span :class="['hamburger', { open: isOpen }]"></span>
      </button>
      <nav :class="['nav-links', { open: isOpen }]">
        <a v-for="link in links" :key="link.href" :href="link.href" class="nav-link" @click="isOpen = false">
          {{ link.text }}
        </a>
      </nav>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)

const links = [
  { text: '首页', href: '/' },
  { text: '文章', href: '/posts/' },
  { text: '项目', href: '/projects' },
  { text: '时间线', href: '/timeline' },
  { text: '关于', href: '/about' },
]
</script>

<style scoped>
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(26, 31, 46, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #3a4158;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  font-family: var(--font-mono);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  text-decoration: none;
}

.nav-toggle {
  display: block;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
}

.hamburger {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  position: relative;
  transition: background var(--transition);
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  left: 0;
  width: 24px;
  height: 2px;
  background: var(--text-primary);
  transition: transform var(--transition);
}

.hamburger::before { top: -7px; }
.hamburger::after { top: 7px; }

.hamburger.open {
  background: transparent;
}

.hamburger.open::before {
  transform: rotate(45deg);
  top: 0;
}

.hamburger.open::after {
  transform: rotate(-45deg);
  top: 0;
}

.nav-links {
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  background: rgba(26, 31, 46, 0.97);
  backdrop-filter: blur(12px);
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transform: translateY(-100%);
  opacity: 0;
  pointer-events: none;
  transition: transform var(--transition), opacity var(--transition);
}

.nav-links.open {
  transform: translateY(0);
  opacity: 1;
  pointer-events: auto;
}

.nav-link {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 0.5rem 0;
  transition: color var(--transition), text-shadow var(--transition);
}

.nav-link:hover {
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
}

@media (min-width: 768px) {
  .nav-toggle {
    display: none;
  }

  .nav-links {
    position: static;
    flex-direction: row;
    gap: 1.5rem;
    background: none;
    backdrop-filter: none;
    padding: 0;
    transform: none;
    opacity: 1;
    pointer-events: auto;
  }
}
</style>
