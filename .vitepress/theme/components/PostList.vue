<template>
  <div id="posts" class="post-list">
    <div class="container">
      <h2 class="section-title">最新文章</h2>
      <div class="card-grid">
        <PostCard v-for="post in displayPosts" :key="post.url" :post="post" />
      </div>
      <p v-if="displayPosts.length === 0" class="no-posts">暂无文章</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { data as allPosts } from '../loaders/posts.data'
import { usePostFilter } from '../composables/usePostFilter'
import PostCard from './PostCard.vue'

const props = defineProps<{ limit?: number }>()

const { filterPosts } = usePostFilter()

const displayPosts = computed(() => {
  const filtered = filterPosts(allPosts)
  return props.limit ? filtered.slice(0, props.limit) : filtered
})
</script>

<style scoped>
.post-list {
  padding: 4rem 0;
}

.section-title {
  font-family: var(--font-mono);
  font-size: 1.5rem;
  color: var(--neon-cyan);
  text-shadow: var(--glow-cyan);
  margin-bottom: 2rem;
  text-align: center;
}

.no-posts {
  text-align: center;
  color: var(--text-secondary);
  padding: 2rem;
}
</style>
