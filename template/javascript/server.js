import fs from 'node:fs/promises'
import express from 'express'
import cookieParser from 'cookie-parser'
import multer from 'multer'
import { fileURLToPath} from 'node:url'

// Constants
const isProduction = process.env.NODE_ENV === 'production'
const port = process.env.PORT || 5173
const base = process.env.BASE || '/'

// Cached production assets
    let templateHtml = ''
    if (isProduction) {
        // In production, always expect pawa-template.html if SSG is used.
        // If it's not there, it's a build misconfiguration.
        templateHtml = await fs.readFile('./dist/client/pawa-template.html', 'utf-8')
}

// Create http server
const app = express()

// ===== MIDDLEWARE (MUST BE BEFORE ROUTES) =====
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

// Configure multer for file uploads (using memory storage)
const upload = multer({ storage: multer.memoryStorage() })

// Add Vite or respective production middlewares
/** @type {import('vite').ViteDevServer | undefined} */
let vite
if (!isProduction) {
  const { createServer } = await import('vite')
  vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base,
  })
  app.use(vite.middlewares)
} else {
  const compression = (await import('compression')).default
  const sirv = (await import('sirv')).default
  app.use(compression()) 
  app.use(base, sirv('./dist/client', { extensions: ['html'] }))
}

app.get('/_csrf', async (req, res) => {
  try {
    let handleCsrfToken
    if (!isProduction) {
      handleCsrfToken = (await vite.ssrLoadModule('./src/main.js')).handleCsrfToken
    } else {
      handleCsrfToken = (await import('./dist/server/main.js')).handleCsrfToken
    }
    
    if (handleCsrfToken) {
      await handleCsrfToken(req, res)
    } else {
      res.status(404).end()
    }
  } catch (error) {
    console.error('CSRF handler error:', error)
    res.status(500).end()
  }
})

// ===== EXPLICIT ACTION HANDLER (BEFORE THE CATCH-ALL) =====
// This MUST come before the '*' route
app.post('/_action', upload.any(), async (req, res) => {
  // console.log('Action endpoint hit:', req.body)
  
  try {
    /** @type {import('./src/entry-server.js').handleServerAction} */
    let handleServerAction
    
    if (!isProduction) {
      handleServerAction = (await vite.ssrLoadModule('./src/main.js')).handleServerAction
    } else {
      handleServerAction = (await import('./dist/server/main.js')).handleServerAction
    }
    
    await handleServerAction(req, res)
  } catch (error) {
    console.error('Action handler error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    })
  }
})

app.post('/_prefetch', async (req, res) => {
  try {
    /** @type {import('./src/entry-server.js').handleRoutePrefetch} */
    let handleServerAction
    
    if (!isProduction) {
      handleServerAction = (await vite.ssrLoadModule('./src/main.js')).handleRoutePrefetch
    } else {
      handleServerAction = (await import('./dist/server/main.js')).handleRoutePrefetch
    }
    
    await handleServerAction(req, res)
  } catch (error) {
    console.error('Action handler error:', error)
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: error.message
    })
  }
})

// ===== SSR CATCH-ALL (GET ONLY) =====
// Using app.get ensures we only attempt to render pages for GET requests,
// leaving other methods to be handled by specific action/api routes or 404.
app.get('*all', async (req, res) => {
  try {
    const url = req.originalUrl.replace(base, '')
    if (res.headersSent) {
      return
    }
    /** @type {string} */
    let template
    /** @type {import('./src/entry-server.js').render} */
    let main
    
    if (!isProduction) {
      // Always read fresh template in development
      template = await fs.readFile('./index.html', 'utf-8')
      template = await vite.transformIndexHtml(url, template, req.originalUrl)
      main = (await vite.ssrLoadModule('./src/main.js')).main
    } else {
      template = templateHtml
      main = (await import('./dist/server/main.js')).main
    }
    

    // Split template
    const [templateStart, templateEnd] = template.split('<!--app-html-->')
    const openTemplate=templateStart.split('<!--app-entry-->')
    res.status(200).set({ 'Content-Type': 'text/html' })
    
    await main({
      url: req.originalUrl,
      write: res.write.bind(res),
      templateStart:openTemplate[1],
      templateEnd,
      templateBegin:openTemplate[0],
    }, res, req)
    
    res.end()
    
  } catch (e) {
    vite?.ssrFixStacktrace(e)
    console.log(e.stack)
    res.status(500).end(e.stack)
  }
})

// Start http server
if (process?.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
  })
}else if (isProduction) {
  app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
  })
}else{
  app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`)
  })
}
export default app;