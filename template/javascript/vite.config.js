import { defineConfig } from 'vite'
import { pawajsPlugin } from 'pawajs-vite-plugin'
import { PawaRoutes, PawaScaffold } from 'supapawajs/plugins';
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
    PawaRoutes(),
    pawajsPlugin(),
    PawaScaffold()
  ]
})