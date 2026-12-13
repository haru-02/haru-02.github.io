import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { routePaths } from './src/router/paths'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    {
      name: 'static-route-pages',
      apply: 'build',
      generateBundle: {
        order: 'post',
        handler(_options, bundle) {
          const indexPage = bundle['index.html']
          if (indexPage?.type !== 'asset') this.error('The build did not emit index.html')

          // GitHub Pages serves a directory's index.html for direct route requests.
          for (const path of Object.values(routePaths)) {
            this.emitFile({
              type: 'asset',
              fileName: `${path.slice(1)}/index.html`,
              source: indexPage.source,
            })
          }
        },
      },
    },
  ],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
