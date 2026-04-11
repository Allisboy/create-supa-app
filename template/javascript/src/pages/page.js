import { html, $state, useInsert } from "pawajs";

export const meta ={
    title: 'Supapawajs - Full-Stack Application',
    description: 'A modern starter template for building apps with Supapawajs and Pawajs.'
}

export default ({ children }) => {
    const isMenuOpen = $state(false)
    const navLinks = [
        { name: 'Features', href: '#features' },
        { name: 'Docs', href: 'https://pawajs.vercel.app' },
        { name: 'GitHub', href: '#' }
    ]

    useInsert({ isMenuOpen, navLinks })

    return html`
        <div class="min-h-screen bg-white text-slate-900 font-sans">
            <!-- Modern Sticky Navbar -->
            <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16 items-center">
                        <div class="flex items-center gap-2">
                            <div class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span class="text-white font-bold text-lg">S</span>
                            </div>
                            <span class="text-xl font-bold tracking-tight">Supa<span class="text-blue-600">pawa</span></span>
                        </div>

                        <!-- Desktop Links -->
                        <div class="hidden md:flex items-center gap-8 font-medium text-slate-600">
                            <div for-each="link in navLinks" for-key="{{link.name}}">
                                <a href="@{link.href}" class="hover:text-blue-600 transition-colors">@{link.name}</a>
                            </div>
                            <a href="/login" class="bg-slate-900 text-white px-5 py-2 rounded-full hover:bg-slate-800 transition-all active:scale-95 shadow-sm">
                                Sign In
                            </a>
                        </div>

                        <!-- Mobile Menu Button -->
                        <button on-click="isMenuOpen.value = !isMenuOpen.value" class="md:hidden p-2 text-slate-600">
                            <svg if="!isMenuOpen.value" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
                            <svg else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
                        </button>
                    </div>
                </div>

                <!-- Mobile Menu -->
                <div if="isMenuOpen.value" class="md:hidden bg-white border-t border-slate-50 px-4 py-4 space-y-3">
                    <div for-each="link in navLinks" for-key="{{link.name}}">
                        <a href="@{link.href}" class="block py-2 text-slate-600 font-medium border-b border-slate-50 last:border-0">@{link.name}</a>
                    </div>
                    <a href="/login" class="block w-full text-center bg-slate-900 text-white py-3 rounded-xl font-semibold">Sign In</a>
                </div>
            </nav>

            <!-- Main Body -->
            <main class="relative">
                <!-- Hero Background Gradient -->
                <div class="absolute inset-0 -z-10 h-full w-full bg-white [background:radial-gradient(125%_125%_at_50%_10%,#fff_40%,#eff6ff_100%)]"></div>
                
                <div class="max-w-7xl mx-auto px-4 pt-20 pb-32">
                    <div class="text-center">
                        <h1 class="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
                            Building Fast Web Apps <br/>
                            <span class="text-blue-600">Just Got Easier.</span>
                        </h1>
                        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
                            Experience the power of resumable SSR, reactive state, and file-based routing. 
                            No boilerplate, no hydration overhead, just pure performance.
                        </p>
                        
                        <!-- Dynamic Page Entry -->
                        <div class="bg-white rounded-3xl shadow-xl shadow-blue-100/50 border border-slate-100 p-8 min-h-[400px]">
                            ${children}
                        </div>
                    </div>
                </div>
            </main>

            <!-- Footer -->
            <footer class="border-t border-slate-100 py-12 bg-slate-50/50">
                <div class="max-w-7xl mx-auto px-4 text-center">
                    <div class="flex justify-center gap-8 mb-6 text-sm font-semibold text-slate-400">
                        <a href="#" class="hover:text-blue-600 transition-colors">Privacy</a>
                        <a href="#" class="hover:text-blue-600 transition-colors">Terms</a>
                        <a href="#" class="hover:text-blue-600 transition-colors">Status</a>
                    </div>
                    <p class="text-slate-400 text-sm">© 2024 Supapawajs. Powering the web runtime.</p>
                </div>
            </footer>
        </div>
    `
}