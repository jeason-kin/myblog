import { createContentLoader } from 'vitepress'

export interface PostData {
  title: string
  url: string
  date: string
  tags: string[]
  categories: string[]
  description: string
}

declare const data: PostData[]
export { data }

export default createContentLoader('posts/**/*.md', {
  transform(raw): PostData[] {
    return raw
      .filter(({ url }) => !url.endsWith('/posts/') && !url.endsWith('/posts/index.html'))
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title || 'Untitled',
        url,
        date: frontmatter.date ? new Date(frontmatter.date).toISOString() : '1970-01-01',
        tags: frontmatter.tags || [],
        categories: frontmatter.categories || [],
        description: frontmatter.description || ''
      }))
      .sort((a, b) => +new Date(b.date) - +new Date(a.date))
  }
})
