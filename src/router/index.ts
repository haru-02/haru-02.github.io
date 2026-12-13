import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/HomePage.vue'
import Portfolio from '@/pages/MyPortfolio.vue'
import Career from '@/pages/MyCareer.vue'
import Contact from '@/pages/ContactMe.vue'
import { routePaths } from './paths'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: routePaths.portfolio, component: Portfolio },
    { path: routePaths.career, component: Career },
    { path: routePaths.contact, component: Contact },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash && document.getElementById(to.hash.slice(1))) return { el: to.hash }
    return { top: 0 }
  },
})

export default router
