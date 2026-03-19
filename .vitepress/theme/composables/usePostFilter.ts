import { ref } from 'vue'

const selectedCategory = ref<string>('')
const selectedTag = ref<string>('')

export interface PostItem {
  title: string
  url: string
  date: string
  tags: string[]
  categories: string[]
  description: string
}

export function usePostFilter() {
  const filterPosts = (posts: PostItem[]) => {
    return posts.filter(post => {
      if (selectedCategory.value && !post.categories.includes(selectedCategory.value)) return false
      if (selectedTag.value && !post.tags.includes(selectedTag.value)) return false
      return true
    })
  }

  const resetFilters = () => {
    selectedCategory.value = ''
    selectedTag.value = ''
  }

  return { selectedCategory, selectedTag, filterPosts, resetFilters }
}
