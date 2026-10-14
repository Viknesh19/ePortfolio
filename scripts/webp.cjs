// One-off image optimizer: re-encodes the listed public/img files as WebP at display size using the
// installed Google Chrome (no native deps), then deletes the originals. Update image paths after running.
const { chromium } = require('playwright-core')
const fs = require('fs')
const path = require('path')

const dir = path.resolve(__dirname, '..', 'public', 'img')
const QUALITY = 0.82
// [relative file, max width in px] (2x the largest rendered slot)
const JOBS = [
  ['profile_pic.png', 920],
  ['projects/cartip.png', 1400],
  ['projects/dashboard.png', 800],
  ['projects/lily.png', 800],
  ['projects/parttime.png', 800],
  ['projects/pne-it.png', 800],
  ['projects/pne-label.png', 800],
  ['edu/uni.jpg', 800],
  ['edu/secondary.jpg', 800],
  ['edu/primary.jpg', 800],
  ['edu/ice-cinno.png', 800],
]

;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  const page = await browser.newPage()
  for (const [rel, maxW] of JOBS) {
    const src = path.join(dir, rel)
    if (!fs.existsSync(src)) {
      console.log('skip (missing)', rel)
      continue
    }
    const mime = /\.png$/i.test(rel) ? 'image/png' : 'image/jpeg'
    const dataUrl = `data:${mime};base64,${fs.readFileSync(src).toString('base64')}`
    const out = await page.evaluate(
      async ({ dataUrl, maxW, q }) => {
        const im = new Image()
        im.src = dataUrl
        await im.decode()
        const s = Math.min(1, maxW / im.naturalWidth)
        const c = document.createElement('canvas')
        c.width = Math.round(im.naturalWidth * s)
        c.height = Math.round(im.naturalHeight * s)
        const ctx = c.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(im, 0, 0, c.width, c.height)
        return { url: c.toDataURL('image/webp', q), w: c.width, h: c.height }
      },
      { dataUrl, maxW, q: QUALITY },
    )
    const dst = src.replace(/\.(png|jpe?g)$/i, '.webp')
    fs.writeFileSync(dst, Buffer.from(out.url.split(',')[1], 'base64'))
    const before = fs.statSync(src).size
    fs.unlinkSync(src)
    console.log(
      `${rel} -> ${path.basename(dst)}  ${out.w}x${out.h}  ${(before / 1024).toFixed(0)}KB -> ${(fs.statSync(dst).size / 1024).toFixed(0)}KB`,
    )
  }
  await browser.close()
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
