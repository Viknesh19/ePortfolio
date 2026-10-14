// Visual check for the WebGL site: serves dist/ with vite preview, then screenshots every section at
// phone / tablet / desktop into shots/<viewport>/<section>.png (gitignored).
//   npm run build && npm run shots            all viewports, dark theme
//   npm run shots -- phone,desktop            subset
//   THEME=light REDUCED=1 npm run shots       blueprint theme / prefers-reduced-motion
const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const root = path.resolve(__dirname, '..')
const PORT = 4173
const THEME = process.env.THEME || 'dark'
const REDUCED = process.env.REDUCED === '1'
const VIEWPORTS = {
  phone: { width: 390, height: 844, mobile: true },
  tablet: { width: 820, height: 1180, mobile: true },
  desktop: { width: 1440, height: 900, mobile: false },
}
const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(VIEWPORTS)
const SECTIONS = ['home', 'about', 'skills', 'projects', 'timeline', 'systems', 'codelab', 'mobile', 'education', 'contact']

;(async () => {
  const { preview } = await import('vite')
  const server = await preview({ preview: { port: PORT, strictPort: true }, logLevel: 'silent' })
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  try {
    for (const name of only) {
      const vp = VIEWPORTS[name]
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        isMobile: vp.mobile,
        hasTouch: vp.mobile,
        reducedMotion: REDUCED ? 'reduce' : 'no-preference',
        colorScheme: THEME === 'light' ? 'light' : 'dark',
      })
      const page = await ctx.newPage()
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      if (THEME === 'light') await page.addInitScript(() => localStorage.setItem('theme', 'light'))
      await page.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(3000) // boot preloader + hero entrance
      const dir = path.join(root, 'shots', `${name}${THEME === 'light' ? '-light' : ''}${REDUCED ? '-rm' : ''}`)
      fs.mkdirSync(dir, { recursive: true })
      for (const id of SECTIONS) {
        const y = await page.evaluate((id) => {
          const el = document.getElementById(id)
          return el ? el.getBoundingClientRect().top + window.scrollY : null
        }, id)
        if (y == null) continue
        await page.evaluate(
          (y) => (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y)),
          y,
        )
        await page.waitForTimeout(1800) // camera damping + reveals
        await page.screenshot({ path: path.join(dir, `${id}.png`) })
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      console.log(
        `${name}: ${SECTIONS.length} shots -> ${path.relative(root, dir)} | overflow ${overflow}px | page errors ${errors.length}`,
      )
      await ctx.close()
    }
  } finally {
    await browser.close()
    await server.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
