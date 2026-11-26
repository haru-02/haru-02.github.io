<script setup lang="ts">
import ProjectPreview from '@/components/ProjectPreview.vue'
import { projects, talks } from '@/data/portfolio'
</script>

<template>
  <header class="page-head">
    <p class="kicker">Portfolio</p>
    <h1 class="page-title">Projects</h1>
  </header>
  <div class="projects-grid">
    <article v-for="p in projects" :key="p.name" :id="p.id" class="project glass">
      <ProjectPreview :image="p.image" :project-id="p.id" />
      <div class="project-copy">
        <h2>{{ p.name }}</h2>
        <p class="stack">{{ p.stack }}</p>
        <p v-if="p.recognition">
          <strong>{{ p.recognition }}</strong>
        </p>
        <p>{{ p.description }}</p>
        <div class="links">
          <a v-if="p.demo" :href="p.demo" target="_blank" rel="noreferrer">Live demo ↗</a>
          <a :href="p.repo" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a v-if="p.pitch" :href="p.pitch" target="_blank" rel="noreferrer">Elevator pitch ↗</a>
        </div>
      </div>
    </article>
  </div>
  <section class="talks">
    <h2 class="section-title">Blogs and talks</h2>
    <div class="projects-grid">
      <article v-for="p in talks" :key="p.name" class="project glass">
        <ProjectPreview :image="p.image" />
        <div class="project-copy">
          <h3>{{ p.name }}</h3>
          <p class="stack">{{ p.stack }}</p>
          <p>{{ p.description }}</p>
          <div class="links">
            <a :href="p.repo" target="_blank" rel="noreferrer"
              >{{ p.name === 'Bsides Leeds' ? 'Watch talk' : 'Read articles' }} ↗</a
            >
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 305px), 1fr));
  gap: 22px;
}
.project {
  padding: 10px;
  display: flex;
  flex-direction: column;
  scroll-margin-top: 22px;
}
.project-copy {
  padding: 20px 14px 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
.project h2,
.project h3 {
  font: 400 1.7rem/1.12 var(--serif);
  letter-spacing: -0.035em;
}
.project p {
  color: var(--muted);
  font-size: 0.95rem;
}
.project .stack {
  font: 0.74rem/1.6 var(--mono);
  color: var(--accent);
}
.links {
  display: flex;
  gap: 18px;
  margin-top: auto;
  padding-top: 8px;
}
.links a {
  font-size: 0.85rem;
  font-weight: 600;
}
.talks {
  margin-top: 55px;
}
.talks > h2 {
  margin-bottom: 24px;
}
</style>
