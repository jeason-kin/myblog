<template>
  <div class="layout">
    <NavBar />
    <main>
      <!-- Home layout -->
      <template v-if="frontmatter.layout === 'home'">
        <Hero />
        <PostList :limit="6" />
      </template>

      <!-- Posts list layout -->
      <template v-else-if="frontmatter.layout === 'posts'">
        <div class="page-wrapper container">
          <h1 class="page-title">所有文章</h1>
          <PostFilter />
          <PostList />
        </div>
      </template>

      <!-- Generic page layout -->
      <template v-else-if="frontmatter.layout === 'page'">
        <Content />
      </template>

      <!-- Default: article detail -->
      <template v-else>
        <article class="article-content">
          <header class="article-header">
            <h1>{{ frontmatter.title }}</h1>
            <div class="article-meta">
              <time v-if="frontmatter.date" class="article-date">{{ formatDate(frontmatter.date) }}</time>
              <div v-if="frontmatter.tags?.length" class="article-tags">
                <span v-for="tag in frontmatter.tags" :key="tag" class="article-tag">{{ tag }}</span>
              </div>
            </div>
          </header>
          <Content />
        </article>
      </template>
    </main>
    <Footer />
    <!-- 回到顶部按钮 -->
    <button
      v-show="showBackTop"
      class="back-to-top"
      @click="scrollToTop"
      aria-label="回到顶部"
    >↑</button>
  </div>
</template>

<script setup lang="ts">
import { useData } from 'vitepress'
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import PostList from './components/PostList.vue'
import PostFilter from './components/PostFilter.vue'
import Footer from './components/Footer.vue'

const { frontmatter } = useData()

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
}

const showBackTop = ref(false)

function onScroll() {
  showBackTop.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.layout {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
  padding-top: 60px; /* navbar height */
}

.page-wrapper {
  padding: 4rem 1rem;
}

.page-title {
  font-family: var(--font-mono);
  font-size: 2rem;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  text-align: center;
  margin-bottom: 2rem;
}

.back-to-top {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 200;
  width: 44px;
  height: 44px;
  border: 1px solid var(--neon-yellow);
  border-radius: 50%;
  background: var(--bg-secondary);
  color: var(--neon-yellow);
  font-size: 1.25rem;
  font-family: var(--font-mono);
  cursor: pointer;
  box-shadow: var(--glow-yellow);
  transition: transform var(--transition), box-shadow var(--transition), background var(--transition);
}

.back-to-top:hover {
  transform: translateY(-3px);
  background: rgba(240, 192, 64, 0.15);
  box-shadow: 0 0 12px #f0c04090, 0 0 24px #f0c04050;
}
</style>
