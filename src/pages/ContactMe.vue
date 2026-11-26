<template>
  <header class="page-head">
    <p class="kicker">Contact</p>
    <h1 class="page-title">Get in touch</h1>
  </header>
  <div class="contact glass">
    <img class="portrait" src="/headshot.jpeg" alt="Rahul Balaji" />
    <div class="copy">
      <h2>Let’s connect.</h2>
      <p>
        Whether you're seeking to network, collaborate, or to share technical insights, I'm always
        eager to connect with driven individuals and innovative teams. Let's explore new
        opportunities together. Feel free to reach out to discuss projects, share ideas, or just say
        hello via these platforms.
      </p>
      <div class="social-links">
        <a
          v-for="link in socialLinks"
          :key="link.label"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="icon" aria-hidden="true" v-html="link.icon"></span>{{ link.label
          }}<span class="arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const socialLinks = [
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/haru02',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.004 1.418-.103.249-.129.597-.129.946v5.441h-3.554s.047-8.842 0-9.769h3.554v1.383c.43-.664 1.199-1.609 2.922-1.609 2.135 0 3.751 1.393 3.751 4.385v5.61zM5.337 8.855c-1.144 0-1.915-.759-1.915-1.712 0-.953.771-1.713 1.96-1.713 1.188 0 1.915.76 1.94 1.713 0 .953-.752 1.712-1.985 1.712zm1.946 11.597H3.392V9.683h3.891v10.769zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/></svg>',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/haru-02',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
  },
  {
    label: 'X (Twitter)',
    url: 'https://x.com/rahul_haru_02',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932zM17.61 20.644h2.039L6.487 3.24H4.299z"/></svg>',
  },
]
</script>

<style scoped>
.contact {
  padding: 12px;
  display: grid;
  grid-template-columns: minmax(180px, 0.65fr) 1.4fr;
}
.portrait {
  width: 100%;
  height: 100%;
  max-height: 530px;
  border-radius: 16px;
  object-fit: cover;
  object-position: center 28%;
}
.copy {
  align-self: center;
  padding: clamp(18px, 4vw, 58px);
}
h2 {
  font-size: clamp(2rem, 4vw, 3.7rem);
}
p {
  color: var(--muted);
  margin: 18px 0 28px;
}
.social-links {
  display: grid;
}
.social-links a {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 15px 5px;
  border-top: 1px solid var(--line);
  text-decoration: none;
  font-weight: 600;
}
.social-links a:hover {
  color: var(--accent);
}
.icon {
  display: inline-flex;
}
.arrow {
  margin-left: auto;
}
@media (max-width: 630px) {
  .contact {
    grid-template-columns: 1fr;
  }
  .portrait {
    height: 240px;
    object-position: center 27%;
  }
}
</style>
