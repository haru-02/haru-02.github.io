<script setup lang="ts">
const links = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Career', to: '/career' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <header class="masthead wrap">
    <RouterLink to="/" class="identity">
      <img src="/headshot.jpeg" alt="" width="38" height="38" />
      <span>Rahul Balaji</span>
    </RouterLink>
    <nav class="glass-nav" aria-label="Main navigation">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
    </nav>
    <a class="github-link" href="https://github.com/haru-02"
      >GitHub <span aria-hidden="true">↗</span></a
    >
  </header>
</template>

<style scoped>
.masthead {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding-block: 22px;
}
.identity,
.github-link {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  width: fit-content;
  text-decoration: none;
  font-weight: 600;
}
.identity {
  font-size: 1.04rem;
  letter-spacing: -0.035em;
}
.identity img {
  border-radius: 50%;
  object-fit: cover;
  object-position: center 28%;
  box-shadow: 0 0 0 3px #fff1de32;
}
.glass-nav {
  display: flex;
  padding: 4px;
  border-radius: 40px;
  background: var(--glass);
  box-shadow: var(--glass-edge);
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}
.glass-nav a {
  padding: 9px 19px;
  font-size: 0.84rem;
  font-weight: 560;
  text-decoration: none;
  border-radius: inherit;
}
.glass-nav a:hover {
  background: var(--tint);
}
.glass-nav .router-link-exact-active {
  background: #fff1de24;
  box-shadow: inset 0 0 0 1px #fff1de24;
  color: var(--ink);
}
.github-link {
  justify-self: end;
  font-size: 0.88rem;
}
.github-link span {
  color: var(--muted);
}
@media (max-width: 680px) {
  .masthead {
    grid-template-columns: 1fr auto;
    padding-block: 15px;
    gap: 14px;
  }
  .glass-nav {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-self: center;
    width: 100%;
  }
  .glass-nav a {
    flex: 1;
    text-align: center;
    padding-inline: 5px;
  }
}
</style>
