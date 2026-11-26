<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ProjectPreview from '@/components/ProjectPreview.vue'
import { projects } from '@/data/portfolio'

const roles = [
  'Software Engineer',
  'Security Engineer',
  'Open-Source contributor',
  'Tech writer',
  'Reader',
]
const roleIndex = ref(0)
let rotation: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rotation = setInterval(() => {
      roleIndex.value = (roleIndex.value + 1) % roles.length
    }, 4000)
  }
})
onUnmounted(() => clearInterval(rotation))
const featured = projects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder - b.featuredOrder)
</script>

<template>
  <section class="hero" aria-labelledby="name">
    <div class="hero-copy">
      <div class="role">
        <i aria-hidden="true"></i>
        <Transition name="role-fade" mode="out-in">
          <span :key="roleIndex">{{ roles[roleIndex] }}</span>
        </Transition>
      </div>
      <h1 id="name">Rahul <em>Balaji</em></h1>
      <p>
        Software Engineer with experience building cloud services, developer tools, AI-assisted
        workflows, and full-stack applications from design through production.
      </p>
      <div class="actions">
        <RouterLink to="/portfolio" class="button primary"
          >View portfolio <span aria-hidden="true">→</span></RouterLink
        >
        <RouterLink to="/contact" class="button">Get in touch</RouterLink>
      </div>
    </div>
  </section>

  <section class="selected" aria-labelledby="work-heading">
    <div class="section-head">
      <h2 class="section-title" id="work-heading">Selected work</h2>
      <RouterLink to="/portfolio" class="text-link"
        >All projects <span aria-hidden="true">→</span></RouterLink
      >
    </div>
    <div class="featured-grid">
      <RouterLink
        v-for="p in featured"
        :key="p.name"
        :to="{ path: '/portfolio', hash: '#' + p.id }"
        class="feature glass"
      >
        <ProjectPreview :image="p.image" :project-id="p.id" />
        <div class="caption">
          <span class="category">{{ p.category }}</span>
          <h3>{{ p.id === 'esbmc' ? 'ESBMC Python Frontend' : p.name }}</h3>
          <span class="arrow" aria-hidden="true">↗</span>
        </div>
      </RouterLink>
    </div>
  </section>
  <section class="about glass">
    <h2 class="section-title">Background</h2>
    <div>
      <p>
        Experienced in TypeScript, Python, AWS, Cloudflare Workers, APIs, Docker, Linux, and
        automated engineering workflows, with hands-on work in MCP integrations, AI agents, testing,
        debugging, and data validation. Proven track record of owning ambiguous problems, automating
        engineering workflows, and building reliable systems with strong correctness and security
        guardrails.
      </p>
      <RouterLink to="/career" class="text-link"
        >Explore my career <span aria-hidden="true">→</span></RouterLink
      >
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  box-shadow: var(--glass-edge);
  background: linear-gradient(105deg, #29232be0 5%, #2b262ea8 48%, #39333a20 85%);
}
.hero::before {
  content: '';
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  -webkit-backdrop-filter: blur(15px);
  backdrop-filter: blur(15px);
  mask-image: linear-gradient(100deg, black 15%, #000d 40%, transparent 75%);
}
.hero-copy {
  position: relative;
  padding: clamp(46px, 5.6vw, 80px) clamp(26px, 5.1vw, 76px);
}
.role-fade-enter-active,
.role-fade-leave-active {
  transition:
    opacity 0.22s ease,
    transform 0.22s ease;
}
.role-fade-enter-from {
  opacity: 0;
  transform: translateY(3px);
}
.role-fade-leave-to {
  opacity: 0;
  transform: translateY(-3px);
}
.role {
  display: inline-flex;
  gap: 9px;
  align-items: center;
  font: 600 0.72rem/1.3 var(--mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
.role i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 3px #efc59a1c;
}
h1 {
  font-size: clamp(4.35rem, 7.65vw, 7.45rem);
  margin: 14px 0 18px;
  letter-spacing: -0.075em;
}
h1 em {
  color: var(--accent);
  font-weight: 400;
}
.hero p {
  max-width: min(49%, 480px);
  font-size: clamp(1rem, 1.22vw, 1.12rem);
  line-height: 1.55;
  color: var(--muted);
}
.actions,
.section-head {
  display: flex;
  align-items: center;
}
.actions {
  gap: 10px;
  margin-top: 28px;
  flex-wrap: wrap;
}
.selected,
.about {
  margin-top: clamp(38px, 4.5vw, 68px);
}
.section-head {
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 22px;
}
.text-link {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  font-size: 0.88rem;
  font-weight: 600;
  text-decoration: none;
}
.text-link:hover {
  text-decoration: underline;
}
.featured-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(12px, 1.6vw, 24px);
}
.feature {
  border-radius: 20px;
  padding: 9px;
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;
}
.feature:hover {
  transform: translateY(-4px);
  background: #37303bd4;
}
.caption {
  position: relative;
  padding: 18px 38px 13px 12px;
}
.category {
  font: 600 0.66rem/1.5 var(--mono);
  color: var(--muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
h3 {
  font-size: clamp(1.15rem, 1.7vw, 1.5rem);
  font-family: var(--serif);
  font-weight: 500;
  margin-top: 5px;
  letter-spacing: -0.035em;
}
.arrow {
  position: absolute;
  right: 7px;
  bottom: 14px;
  width: 30px;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--line);
}
.about {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 28px;
  padding: clamp(24px, 4vw, 50px);
}
.about p {
  color: var(--muted);
}
.about a {
  margin-top: 16px;
}
@media (max-width: 1000px) {
  .featured-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 760px) {
  .hero p {
    max-width: 62%;
  }
}
@media (max-width: 580px) {
  .hero {
    background: linear-gradient(0deg, #252027e8 12%, #252027ae 56%, #2520271c);
  }
  .hero::before {
    mask-image: linear-gradient(0deg, black 8%, #000b 60%, transparent 95%);
  }
  .hero-copy {
    padding: 115px 22px 30px;
  }
  .hero p {
    max-width: 100%;
  }
  h1 {
    font-size: clamp(3.4rem, 13vw, 4.9rem);
  }
  .featured-grid,
  .about {
    grid-template-columns: 1fr;
  }
  .about {
    gap: 15px;
  }
}
</style>
