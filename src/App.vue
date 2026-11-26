<script setup lang="ts">
import GlassNav from './components/GlassNav.vue'
</script>

<template>
  <a href="#content" class="skip-link">Skip to content</a>
  <GlassNav />
  <main id="content" class="wrap" tabindex="-1"><RouterView /></main>
  <footer class="footer wrap">
    <span>Rahul Balaji</span>
    <div>
      <a href="https://github.com/haru-02">GitHub ↗</a
      ><a href="https://linkedin.com/in/haru02">LinkedIn ↗</a>
    </div>
  </footer>
</template>

<style>
:root {
  color-scheme: dark;
  --ink: #f7f2ea;
  --muted: #d6cfc9;
  --accent: #efc59a;
  --line: #f8ece32e;
  --tint: #f5dfcf13;
  --glass: linear-gradient(135deg, #fae1d612, transparent 58%), #211e25ad;
  --glass-edge: inset 0 1px 0 #ffefe638, inset 0 0 0 1px #ffefe61c, 0 12px 34px #08070c33;
  --serif: 'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Georgia, serif;
  --mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    sans-serif;
  color: var(--ink);
  background: #151419;
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  min-width: 280px;
}
#app {
  position: relative;
  isolation: isolate;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
}
/* One photograph behind every pane keeps the branches aligned as the page scrolls. */
#app::before {
  content: '';
  pointer-events: none;
  position: fixed;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(0deg, #131218f5, #17161c9c 62%, #15131b8c),
    linear-gradient(100deg, #15131ac9 4%, transparent 74%),
    url('/background.jpg') center 44% / cover no-repeat;
}
main {
  flex: 1;
}
.wrap {
  width: min(1232px, calc(100% - clamp(32px, 8vw, 128px)));
  margin-inline: auto;
}
h1,
h2,
h3,
p {
  margin: 0;
}
h1,
h2 {
  font-family: var(--serif);
  font-weight: 400;
  letter-spacing: -0.045em;
  line-height: 1.06;
}
p,
li {
  line-height: 1.65;
}
a {
  color: inherit;
  text-underline-offset: 0.22em;
}
:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
}
.skip-link {
  position: absolute;
  left: 1rem;
  top: -6rem;
  background: #211e25;
  padding: 12px;
  z-index: 10;
}
.skip-link:focus {
  top: 1rem;
}
.glass {
  background: var(--glass);
  border-radius: 24px;
  box-shadow: var(--glass-edge);
  -webkit-backdrop-filter: blur(15px);
  backdrop-filter: blur(15px);
}
.kicker {
  display: flex;
  align-items: center;
  gap: 9px;
  font: 600 0.69rem/1.4 var(--mono);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--accent);
}
.kicker::before {
  content: '';
  width: 21px;
  height: 1px;
  background: currentColor;
}
.page-title {
  font-size: clamp(2.9rem, 6vw, 5.5rem);
  margin-top: 14px;
}
.page-head {
  margin-block: clamp(30px, 5vw, 72px) 38px;
}
.section-title {
  font-size: clamp(2.3rem, 4vw, 3.55rem);
}
.button {
  display: inline-flex;
  gap: 16px;
  align-items: center;
  justify-content: center;
  border-radius: 30px;
  background: var(--tint);
  border: 1px solid var(--line);
  padding: 12px 21px;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
  transition:
    background 0.2s,
    transform 0.2s;
}
.button.primary {
  color: #261e1c;
  background: #ecd1b4;
  border-color: transparent;
}
.button:hover {
  background: #fff0de24;
  transform: translateY(-2px);
}
.button.primary:hover {
  background: #f6dfc7;
}
.footer {
  margin-top: clamp(50px, 7vw, 96px);
  padding-block: 24px 32px;
  border-top: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  font-size: 0.84rem;
  color: var(--muted);
}
.footer div {
  display: flex;
  gap: 18px;
}
.footer a {
  text-decoration: none;
}
.footer a:hover {
  text-decoration: underline;
}
@media (prefers-reduced-motion: no-preference) {
  .hero-copy,
  .page-head {
    animation: settle-in 650ms cubic-bezier(0.2, 0.7, 0.3, 1) both;
  }
  .feature {
    animation: settle-in 550ms cubic-bezier(0.2, 0.7, 0.3, 1) backwards;
  }
  .feature:nth-child(2) {
    animation-delay: 75ms;
  }
  .feature:nth-child(3) {
    animation-delay: 150ms;
  }
}
@keyframes settle-in {
  from {
    opacity: 0;
    transform: translateY(9px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
