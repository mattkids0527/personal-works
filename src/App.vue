<script setup>
import { ref } from 'vue';
import PortraitFrame from './PortraitFrame.vue';
import ProjectDetails from './ProjectDetails.vue';
import ProjectGallery from './ProjectGallery.vue';
import { profile, projects } from './content.js';

const gallery = ref(null);

// 支援原生對話框時開啟圖片輪播，其餘情況保留作品的行內說明。
function viewProject(event, project) {
  if (!gallery.value?.open(project)) return;
  event.preventDefault();
}
</script>

<template>
  <header class="site-header shell" id="top">
    <a class="wordmark" href="#top" lang="en">{{ profile.name }}<span aria-hidden="true">.</span></a>
    <nav aria-label="主要導覽">
      <a href="#about">關於我</a>
      <a href="#works">作品集</a>
    </nav>
  </header>

  <main class="shell">
    <section class="hero" id="about" aria-labelledby="intro-title">
      <div class="intro">
        <h1 id="intro-title">嗨，我是 <span lang="en">{{ profile.name }}<i aria-hidden="true">.</i></span></h1>
        <p class="intro-copy">{{ profile.introduction }}</p>
        <a class="work-link" href="#works">瀏覽作品<span aria-hidden="true">↓</span></a>
      </div>
      <PortraitFrame />
    </section>

    <section class="works" id="works" aria-labelledby="works-title">
      <div class="section-title">
        <h2 id="works-title">精選作品</h2>
      </div>
      <div class="project-grid">
        <article v-for="project in projects" :key="project.id" :aria-labelledby="`${project.id}-title`">
          <details class="project" :data-project="project.id">
            <summary :aria-haspopup="gallery?.supported ? 'dialog' : undefined" @click="viewProject($event, project)">
              <img class="project-cover" :src="project.slides[0].src" alt="">
              <span class="project-info">
                <span class="project-category">{{ project.category }}</span>
                <span class="project-title project-brand" :id="`${project.id}-title`">
                  <img v-if="project.logo" class="project-logo" :src="project.logo" alt="">
                  {{ project.title }}
                </span>
                <span class="project-icon" aria-hidden="true"></span>
                <span class="project-summary">{{ project.summary }}</span>
              </span>
            </summary>
            <div class="project-detail">
              <ProjectDetails :project="project" />
              <a v-if="project.url?.trim()" :href="project.url.trim()">前往作品</a>
            </div>
          </details>
        </article>
      </div>
    </section>
  </main>

  <ProjectGallery ref="gallery" />
</template>

<style scoped>
.project-detail a { text-decoration: underline; text-underline-offset: .2em; }
</style>
