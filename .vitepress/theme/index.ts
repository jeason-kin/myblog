import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import AboutPage from './components/AboutPage.vue'
import ProjectCard from './components/ProjectCard.vue'
import Timeline from './components/Timeline.vue'

import './styles/vars.css'
import './styles/base.css'
import './styles/article.css'
import './styles/code-terminal.css'
import './styles/responsive.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('AboutPage', AboutPage)
    app.component('ProjectCard', ProjectCard)
    app.component('Timeline', Timeline)
  }
} satisfies Theme
