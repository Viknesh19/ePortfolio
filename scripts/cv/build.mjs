// Renders scripts/cv/data.mjs to A4 PDFs with the installed Playwright + Google Chrome.
//   npm run cv            -> all variants into public/cv/, dev copied to public/Vikneshwaran-CV.pdf
//   npm run cv -- data    -> one variant
//   PHOTO=1 npm run cv    -> include the portrait (Malaysian convention); off by default
//   CV_PREVIEW_DIR=path   -> also write a PNG preview per variant
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { base, experience, projects, variants } from './data.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const outDir = path.join(root, 'public', 'cv')
const only = process.argv[2]
const MAX_PAGES = { dev: 1, data: 1, it: 2 }

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

function photoDataUrl() {
  if (process.env.PHOTO !== '1') return ''
  for (const f of ['profile_pic.webp', 'profile_pic.png']) {
    const p = path.join(root, 'public', 'img', f)
    if (fs.existsSync(p)) {
      const mime = f.endsWith('.webp') ? 'image/webp' : 'image/png'
      return `data:${mime};base64,${fs.readFileSync(p).toString('base64')}`
    }
  }
  return ''
}

const CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; background: #fff; }
body { font-family: Sora, system-ui, sans-serif; color: #111827; font-size: 9.1pt; line-height: 1.36;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.page { width: 210mm; min-height: 297mm; padding: 10mm 13mm 8mm 15mm; position: relative; }
.page::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3mm;
  background: linear-gradient(180deg, #0ea5c4, #2563eb 55%, #7c3aed); }
.head { display: flex; justify-content: space-between; align-items: flex-start; gap: 8mm;
  padding-bottom: 3mm; border-bottom: 1.5px solid #0f9bb5; }
h1 { font-family: 'Chakra Petch', Sora, sans-serif; font-weight: 700; font-size: 20pt; line-height: 1.05;
  letter-spacing: -0.01em; text-transform: uppercase; margin: 0; }
.headline { margin: 1.2mm 0 0; font-weight: 600; font-size: 10.5pt; color: #0b7f95; }
.contact { margin: 1.8mm 0 0; font-family: 'JetBrains Mono', monospace; font-size: 7.4pt; color: #4b5563;
  display: flex; flex-wrap: wrap; gap: 0.8mm 4mm; }
.contact a { color: inherit; text-decoration: none; }
.photo { width: 24mm; height: 24mm; border-radius: 50%; object-fit: cover; border: 1.5px solid #0f9bb5; flex: none; }
.sec { display: grid; grid-template-columns: 26mm 1fr; column-gap: 4mm; padding: 2.5mm 0; border-bottom: 1px solid #e5eaf0; }
.sec:last-child { border-bottom: 0; }
/* tracking kept small: wide letter-spacing makes PDF text extractors read "P R O F I L E" */
h2 { margin: 0.6mm 0 0; font-family: 'JetBrains Mono', monospace; font-weight: 500; font-size: 7.4pt;
  letter-spacing: 0.05em; text-transform: uppercase; color: #0b7f95; }
p { margin: 0; }
.skills p { margin: 0 0 0.7mm; } .skills b { font-weight: 600; }
.job { margin-bottom: 2mm; } .job:last-child { margin-bottom: 0; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
.role { font-weight: 600; font-size: 9.6pt; } .org { color: #0b7f95; font-weight: 500; }
.when { font-family: 'JetBrains Mono', monospace; font-size: 7.4pt; color: #64748b; white-space: nowrap; }
ul { margin: 0.6mm 0 0; padding-left: 3.6mm; } li { margin: 0 0 0.4mm; padding-left: 0.4mm; } li::marker { color: #0f9bb5; }
.proj { margin-bottom: 1.5mm; } .proj:last-child { margin-bottom: 0; }
.proj .row { flex-wrap: wrap; justify-content: flex-start; gap: 0 2.5mm; }
.meta { font-family: 'JetBrains Mono', monospace; font-size: 7.2pt; color: #64748b; }
.edu { margin-bottom: 1.2mm; } .edu:last-child { margin-bottom: 0; }
.note { color: #4b5563; }
`

function render(key) {
  const v = variants[key]
  const photo = photoDataUrl()
  const contact = [
    esc(base.location),
    `<a href="mailto:${esc(base.email)}">${esc(base.email)}</a>`,
    base.phone ? esc(base.phone) : '',
    ...base.links.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`),
  ]
    .filter(Boolean)
    .map((s) => `<span>${s}</span>`)
    .join('')

  const jobs = v.experience
    .map(([id, set]) => {
      const x = experience[id]
      const bullets = (x.bullets[set] || []).map((b) => `<li>${esc(b)}</li>`).join('')
      return `<div class="job"><div class="row"><span><span class="role">${esc(x.role)}</span> · <span class="org">${esc(
        x.org,
      )}</span></span><span class="when">${esc(x.period)}</span></div><ul>${bullets}</ul></div>`
    })
    .join('')

  const projs = v.projects
    .map((id) => {
      const p = projects[id]
      return `<div class="proj"><div class="row"><span class="role">${esc(p.name)}</span><span class="meta">${esc(
        p.meta,
      )}</span></div><p>${esc(p.line)}</p></div>`
    })
    .join('')

  const edu = base.education
    .map(
      (e) =>
        `<div class="edu"><div class="row"><span><span class="role">${esc(e.title)}</span> · <span class="org">${esc(
          e.org,
        )}</span></span><span class="when">${esc(e.period)}</span></div>${e.note ? `<p class="note">${esc(e.note)}</p>` : ''}</div>`,
    )
    .join('')

  const awards = base.awards
    .map(
      (a) =>
        `<div class="edu"><span class="role">${esc(a.title)}</span> · <span class="org">${esc(a.org)}</span>${
          a.note ? ` <span class="note">${esc(a.note)}</span>` : ''
        }</div>`,
    )
    .join('')

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(base.name)} - CV</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@700&family=Sora:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body><main class="page">
<header class="head"><div><h1>${esc(base.name)}</h1><p class="headline">${esc(v.headline)}</p><p class="contact">${contact}</p></div>${
    photo ? `<img class="photo" src="${photo}" alt="">` : ''
  }</header>
<section class="sec"><h2>Profile</h2><div><p>${esc(v.summary)}</p></div></section>
<section class="sec"><h2>Skills</h2><div class="skills">${v.skills
    .map(([k, t]) => `<p><b>${esc(k)}:</b> ${esc(t)}</p>`)
    .join('')}</div></section>
<section class="sec"><h2>Experience</h2><div>${jobs}</div></section>
<section class="sec"><h2>Projects</h2><div>${projs}</div></section>
<section class="sec"><h2>Education</h2><div>${edu}<p class="note"><b>Languages:</b> ${esc(base.languages)}</p></div></section>
<section class="sec"><h2>Awards</h2><div>${awards}</div></section>
</main></body></html>`
}

// Chrome writes the page tree uncompressed, so the Pages node's /Count is the page total.
const pageCount = (buf) => Number((buf.toString('latin1').match(/\/Count\s+(\d+)/) || [])[1] || 0)

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage()
fs.mkdirSync(outDir, { recursive: true })
let failed = false
for (const key of Object.keys(variants)) {
  if (only && only !== key) continue
  await page.setContent(render(key), { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const file = path.join(outDir, `${variants[key].file}.pdf`)
  const pdf = await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true })
  const pages = pageCount(pdf)
  const ok = pages > 0 && pages <= MAX_PAGES[key]
  if (!ok) failed = true
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${key.padEnd(4)} ${pages} page(s)  ${path.relative(root, file)}`)
  if (process.env.CV_PREVIEW_DIR) {
    fs.mkdirSync(process.env.CV_PREVIEW_DIR, { recursive: true })
    await page.setViewportSize({ width: 794, height: 1123 })
    await page.screenshot({ path: path.join(process.env.CV_PREVIEW_DIR, `${key}.png`), fullPage: true })
  }
  if (key === 'dev') fs.copyFileSync(file, path.join(root, 'public', 'Vikneshwaran-CV.pdf'))
}
await browser.close()
if (failed) {
  console.error('A variant overflowed its page budget. Trim data.mjs or tighten CSS in build.mjs.')
  process.exit(1)
}
