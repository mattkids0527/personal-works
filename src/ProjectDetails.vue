<script setup>
defineProps({
  project: { type: Object, required: true },
});
</script>

<template>
  <ul class="project-facts">
    <li><strong>專案</strong> {{ project.description }}</li>
    <li><strong>前端語言</strong> {{ project.frontend }}</li>
    <li><strong>後端語言</strong> {{ project.backend }}</li>
    <li><strong>AI 協作</strong> {{ project.aiCollaboration }}</li>
    <li>
      <strong>功能介紹</strong>
      <ul>
        <li v-for="feature in project.features" :key="feature">{{ feature }}</li>
      </ul>
    </li>
  </ul>
</template>

<style scoped>
.project-facts, .project-facts ul {
  margin: 0;
  padding-inline-start: 1.2em;
}

.project-facts li + li, .project-facts ul { margin-block-start: .3em; }
.project-facts strong { color: var(--ink); margin-inline-end: .35em; }
</style>
