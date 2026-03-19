<template>
  <div class="post-filter">
    <div class="filter-group" v-if="allCategories.length">
      <span class="filter-label">分类:</span>
      <button
        :class="['filter-btn', { active: selectedCategory === '' }]"
        @click="selectedCategory = ''"
      >全部</button>
      <button
        v-for="cat in allCategories"
        :key="cat"
        :class="['filter-btn', { active: selectedCategory === cat }]"
        @click="selectedCategory = cat"
      >{{ cat }}</button>
    </div>
    <div class="filter-group" v-if="allTags.length">
      <span class="filter-label">标签:</span>
      <button
        :class="['filter-btn tag', { active: selectedTag === '' }]"
        @click="selectedTag = ''"
      >全部</button>
      <button
        v-for="tag in allTags"
        :key="tag"
        :class="['filter-btn tag', { active: selectedTag === tag }]"
        @click="selectedTag = tag"
      >{{ tag }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { data as allPosts } from '../loaders/posts.data'
import { usePostFilter } from '../composables/usePostFilter'

const { selectedCategory, selectedTag } = usePostFilter()

const allCategories = computed(() => {
  const set = new Set<string>()
  allPosts.forEach(p => p.categories.forEach(c => set.add(c)))
  return Array.from(set).sort()
})

const allTags = computed(() => {
  const set = new Set<string>()
  allPosts.forEach(p => p.tags.forEach(t => set.add(t)))
  return Array.from(set).sort()
})
</script>

<style scoped>
.post-filter {
  margin-bottom: 2rem;
}

.filter-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.filter-label {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--text-secondary);
  margin-right: 0.25rem;
}

.filter-btn {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  padding: 4px 12px;
  border: 1px solid #3a4158;
  border-radius: 4px;
  background: transparent;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition);
}

.filter-btn:hover {
  border-color: var(--neon-cyan);
  color: var(--neon-cyan);
}

.filter-btn.active {
  border-color: var(--neon-cyan);
  color: var(--neon-cyan);
  box-shadow: var(--glow-cyan);
  background: rgba(0, 212, 200, 0.08);
}

.filter-btn.tag.active {
  border-color: var(--neon-red);
  color: var(--neon-red);
  box-shadow: var(--glow-red);
  background: rgba(231, 76, 90, 0.08);
}
</style>
