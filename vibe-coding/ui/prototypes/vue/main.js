import { computed, createApp, ref } from 'vue/dist/vue.esm-bundler.js'
import { projects } from '../projects.js'
import '../style.css'

createApp({
  // 根據選取的分類更新可見作品。
  setup() {
    const categories = [...new Set(projects.map(project => project.category))]
    const activeCategory = ref('全部')
    const filters = ['全部', ...categories]
    const visibleProjects = computed(() => activeCategory.value === '全部'
      ? projects
      : projects.filter(project => project.category === activeCategory.value))

    return { activeCategory, filters, visibleProjects }
  },
  template: `
    <header><a href="/">作品集首頁</a><span>Vue 範例</span></header>
    <main>
      <section class="hero">
        <h1>個人作品集</h1>
        <p>用設計與程式，把生活裡的小問題做成可用的作品。</p>
      </section>
      <div class="filters" role="group" aria-label="作品分類">
        <button v-for="filter in filters" :key="filter" type="button"
          :aria-pressed="activeCategory === filter" @click="activeCategory = filter">
          {{ filter }}
        </button>
      </div>
      <section class="grid" aria-label="精選作品">
        <article v-for="project in visibleProjects" :key="project.id" class="card">
          <div :class="['art', project.art]" aria-hidden="true">{{ project.motif }}</div>
          <div class="copy">
            <small>{{ project.category }}</small>
            <h2>{{ project.title }}</h2>
            <p>{{ project.summary }}</p>
            <details><summary>作品介紹</summary><p>{{ project.detail }}</p></details>
          </div>
        </article>
      </section>
    </main>
    <footer>個人作品集 · 示範內容</footer>
  `,
}).mount('#app')
