import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/HomePage.vue'
import Portfolio from '@/pages/MyPortfolio.vue'
import Career from '@/pages/MyCareer.vue'
import Contact from '@/pages/ContactMe.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/portfolio', component: Portfolio },
    { path: '/career', component: Career },
    { path: '/contact', component: Contact },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash && document.getElementById(to.hash.slice(1))) return { el: to.hash }
    return { top: 0 }
  },
})

export default router
