import { defineConfig } from 'vite'
import { pawajsPlugin } from 'pawajs-vite-plugin'
import  PawaScaffold  from 'supapawajs/vite-plugin-pawa-scaffold';;
import  PawaRoutes  from 'supapawajs/vite-plugin-pawa-routes';
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
    PawaScaffold(),
    PawaRoutes(),
    pawajsPlugin(),
  ]
})