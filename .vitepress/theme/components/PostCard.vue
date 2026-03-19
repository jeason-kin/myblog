<template>
  <a :href="post.url" class="post-card">
    <div class="post-card-body">
      <h3 class="post-card-title">{{ post.title }}</h3>
      <p class="post-card-desc">{{ post.description }}</p>
      <div class="post-card-meta">
        <time class="post-card-date">{{ formatDate(post.date) }}</time>
        <div class="post-card-tags">
          <span v-for="tag in post.tags" :key="tag" class="post-card-tag">{{ tag }}</span>
        </div>
      </div>
    </div>
  </a>
</template>

<script setup lang="ts">
import type { PostData } from '../loaders/posts.data'

defineProps<{ post: PostData }>()

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
}
</script>

<style scoped>
.post-card {
  display: block;
  padding: 1.25rem;
  border: 1px solid #3a4158;
  border-radius: var(--radius);
  background: var(--bg-card);
  text-decoration: none;
  transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition);
}

.post-card-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.post-card-desc {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 0.75rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.post-card-date {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--neon-cyan);
}

.post-card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
}

.post-card-tag {
  font-size: 0.7rem;
  padding: 1px 6px;
  border: 1px solid var(--neon-purple);
  border-radius: 3px;
  color: var(--neon-purple);
}
</style>
