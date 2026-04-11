import { generateStaticSites } from './dist/server/main.js'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, 'dist/client')

// Run the static site generation
generateStaticSites({
    distDir
}).then(() => {
    console.log('Prerendering complete.')
    process.exit(0)
}).catch((err) => {
    console.error('Prerendering failed:', err)
    process.exit(1)
})
