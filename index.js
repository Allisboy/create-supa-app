#!/usr/bin/env node

import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'
import readline from 'readline'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const question = (query) => new Promise((resolve) => rl.question(query, resolve))

const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    dim: '\x1b[2m',
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    cyan: '\x1b[36m',
}

const log = {
    info: (msg) => console.log(`${colors.blue}➜${colors.reset} ${msg}`),
    success: (msg) => console.log(`${colors.green}✓${colors.reset} ${msg}`),
    error: (msg) => console.log(`${colors.red}✗${colors.reset} ${msg}`),
    warn: (msg) => console.log(`${colors.yellow}⚠${colors.reset} ${msg}`),
    title: (msg) => console.log(`\n${colors.bright}${colors.cyan}${msg}${colors.reset}\n`),
}

const copyDir = (src, dest) => {
    if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true })
    
    const entries = fs.readdirSync(src, { withFileTypes: true })
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name)
        const destPath = path.join(dest, entry.name)
        
        if (entry.isDirectory()) {
            copyDir(srcPath, destPath)
        } else {
            fs.copyFileSync(srcPath, destPath)
        }
    }
}

const updatePackageJson = (projectPath, projectName) => {
    const packagePath = path.join(projectPath, 'package.json')
    const pkg = JSON.parse(fs.readFileSync(packagePath, 'utf-8'))
    pkg.name = projectName
    fs.writeFileSync(packagePath, JSON.stringify(pkg, null, 2))
}

const main = async () => {
    log.title('🚀 Supapawajs - Full-Stack Meta-Framework')
    
    // Get project name
    let projectName = process.argv[2]
    if (!projectName) {
        projectName = await question('📁 Project name: ')
        if (!projectName) {
            log.error('Project name is required')
            process.exit(1)
        }
    }
    
    // Validate project name
    if (!/^[a-z0-9-]+$/.test(projectName)) {
        log.error('Project name must contain only lowercase letters, numbers, and hyphens')
        process.exit(1)
    }
    
    const projectPath = path.join(process.cwd(), projectName)
    
    // Check if directory exists
    if (fs.existsSync(projectPath)) {
        log.error(`Directory "${projectName}" already exists`)
        process.exit(1)
    }
    
    // // Choose template
    log.info('\nSelect a template:')
    console.log(`  ${colors.green}1)${colors.reset} Javascript (recommended)`)
    // console.log(`  ${colors.green}2)${colors.reset} With Authentication`)
    // console.log(`  ${colors.green}3)${colors.reset} Minimal (no extra features)`)
    
    const templateChoice = await question('\n👉 Choose template (1): ')
    let template = 'Javascript'
    // if (templateChoice === '2') template = 'with-auth'
    // if (templateChoice === '3') template = 'minimal'
    
    // Choose deployment target
    log.info('\nSelect a deployment target:')
    console.log(`  ${colors.green}1)${colors.reset} Default (Node.js/Docker)`)
    console.log(`  ${colors.green}2)${colors.reset} Vercel`)
    console.log(`  ${colors.green}3)${colors.reset} Netlify`)
    
    const targetChoice = await question('\n👉 Choose target (1): ')
    let target = targetChoice === '2' ? 'vercel' : (targetChoice === '3' ? 'netlify' : 'default')

    // Create project
    log.info(`\nCreating Supapawajs app in ${projectPath}...`)
    fs.mkdirSync(projectPath, { recursive: true })
    
    // Copy template files
    // const templatePath = path.join(__dirname, 'templates', template)
    const templatePath = path.join(__dirname, 'template',template)

    copyDir(templatePath, projectPath)
    
    // Add deployment specific configuration files
    if (target !== 'default') {
        const targetPath = path.join(__dirname, 'template', target)
        if (fs.existsSync(targetPath)) {
            copyDir(targetPath, projectPath)
            log.success(`Added ${target} configuration files from template`)
        } else {
            log.warn(`No specific template folder found for ${target}, skipping extra config.`)
        }
    }

    // Update package.json with project name
    updatePackageJson(projectPath, projectName)
    
    log.success('Project created successfully!')
    
    // Ask about installing dependencies
    const install = await question('\n📦 Install dependencies? (Y/n): ')
    
    if (install.toLowerCase() !== 'n') {
        log.info('Installing dependencies...')
        try {
            execSync('npm install', { cwd: projectPath, stdio: 'inherit' })
            log.success('Dependencies installed!')
        } catch (error) {
            log.warn('Failed to install dependencies. Run "npm install" manually.')
        }
    }
    
    // Final instructions
    log.title('✨ Done!')
    console.log(`  cd ${projectName}`)
    console.log(`  npm run dev`)
    console.log(`\n  ${colors.dim}Open http://localhost:5173 to see your app${colors.reset}\n`)
    
    rl.close()
}

main().catch((error) => {
    log.error(error.message)
    process.exit(1)
})