// Renders the project pictures in public/img/art with the path tracer in scenes.glsl.
//
//   npm run art                    all of them
//   npm run art -- cartip lily     some of them
//   npm run art -- --draft         quick look: half size, few samples (set ART_OUT to write it elsewhere)
//
// Each project gets two files: <id>.webp (the picture, neutral) and <id>-light.webp (where its accent
// light falls). Needs Chrome and a GPU; about 20 seconds a picture on an integrated one.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const here = dirname(fileURLToPath(import.meta.url))
// order = SCENE number in scenes.glsl
// prettier-ignore
const IDS = [
  'cartip', 'ocr', 'power-platform', 'data-viz', 'auto-label', 'pne-systems', 'lily', 'leadership',
  'quoteflow', 'yumearc', 'otoko', 'battle-chess', 'trading-bot', 'ustime',
]

const args = process.argv.slice(2)
const draft = args.includes('--draft')
const wanted = args.filter((a) => !a.startsWith('--'))
const unknown = wanted.filter((id) => !IDS.includes(id))
if (unknown.length) throw new Error(`No scene called ${unknown.join(', ')}. Scenes: ${IDS.join(', ')}`)

const out = process.env.ART_OUT ?? join(here, '../../public/img/art')
const [width, height, samples] = draft ? [800, 500, 32] : [1600, 1000, 144]
const glsl = readFileSync(join(here, 'scenes.glsl'), 'utf8')
mkdirSync(out, { recursive: true })

/** Runs in the page: trace one scene and return both layers as WebP data URLs. */
async function trace({ glsl, scene, width, height, samples }) {
  const canvas = Object.assign(document.createElement('canvas'), { width, height })
  const gl = canvas.getContext('webgl2', { preserveDrawingBuffer: true })
  if (!gl?.getExtension('EXT_color_buffer_float')) throw new Error('needs WebGL2 with float targets')

  const program = (fragment) => {
    const p = gl.createProgram()
    const add = (type, source) => {
      const s = gl.createShader(type)
      gl.shaderSource(s, source)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
      gl.attachShader(p, s)
    }
    add(
      gl.VERTEX_SHADER,
      '#version 300 es\nvoid main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0., 1.); }',
    )
    add(gl.FRAGMENT_SHADER, '#version 300 es\n' + fragment)
    gl.linkProgram(p)
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p))
    return p
  }
  const targets = [0, 1].map(() => {
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32F, width, height)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
    const frame = gl.createFramebuffer()
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0)
    gl.clearBufferfv(gl.COLOR, 0, [0, 0, 0, 0])
    return { texture, frame }
  })

  const tracer = program(`#define SCENE ${scene}\n${glsl}`)
  gl.viewport(0, 0, width, height)
  gl.enable(gl.SCISSOR_TEST)
  const rows = 4 // short draws, so the desktop stays responsive
  const pixel = new Float32Array(4)
  for (let i = 0; i < samples; i++) {
    const [from, to] = i % 2 ? [targets[1], targets[0]] : [targets[0], targets[1]]
    gl.useProgram(tracer)
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.frame)
    gl.bindTexture(gl.TEXTURE_2D, from.texture)
    gl.uniform2f(gl.getUniformLocation(tracer, 'uRes'), width, height)
    gl.uniform1i(gl.getUniformLocation(tracer, 'uFrame'), i)
    for (let r = 0; r < rows; r++) {
      gl.scissor(0, (r * height) / rows, width, height / rows)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    if (i % 4 === 3) {
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, pixel) // wait for the GPU
      await new Promise((r) => setTimeout(r))
    }
  }
  gl.disable(gl.SCISSOR_TEST)

  // Develop. Two passes of an edge-stopping blur take out the last grain, then a filmic curve.
  const develop = program(`
    precision highp float;
    uniform sampler2D uSum; uniform int uLayer;
    out vec4 c;
    vec2 at(ivec2 p) { vec4 s = texelFetch(uSum, clamp(p, ivec2(0), textureSize(uSum, 0) - 1), 0); return s.rg / s.a; }
    float film(float x) { x *= 1.15; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main() {
      ivec2 p = ivec2(gl_FragCoord.xy);
      vec2 mid = vec2(0.); float n = 0.;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { mid += at(p + ivec2(x, y)); n++; }
      mid /= n;
      vec2 sum = vec2(0.), w = vec2(0.);
      for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
        vec2 v = at(p + ivec2(x, y));
        vec2 k = exp(-abs(v - mid) / (.012 + mid * .22)) * exp(-float(x * x + y * y) * .35);
        sum += v * k; w += k;
      }
      vec2 v = sum / max(w, vec2(1e-5));
      float x = uLayer == 0 ? film(v.r) : max(1. - exp(-v.g * 1.3) - .008, 0.);
      c = vec4(vec3(pow(x, 1. / 2.2)), 1.);
    }`)
  gl.useProgram(develop)
  gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  gl.bindTexture(gl.TEXTURE_2D, targets[samples % 2].texture)
  const layer = async (index, quality, bloom) => {
    gl.uniform1i(gl.getUniformLocation(develop, 'uLayer'), index)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    const page = Object.assign(document.createElement('canvas'), { width, height })
    const ctx = page.getContext('2d')
    ctx.drawImage(canvas, 0, 0)
    if (bloom) {
      ctx.globalCompositeOperation = 'lighter'
      for (const [radius, alpha] of [
        [width / 160, 0.35],
        [width / 40, 0.3],
      ]) {
        ctx.globalAlpha = alpha
        ctx.filter = `blur(${radius}px)`
        ctx.drawImage(canvas, 0, 0)
      }
    }
    return page.toDataURL('image/webp', quality)
  }
  return [await layer(0, 0.84, false), await layer(1, 0.78, true)]
}

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
})
try {
  const page = await browser.newPage()
  for (const id of wanted.length ? wanted : IDS) {
    const start = Date.now()
    const files = await page.evaluate(trace, { glsl, scene: IDS.indexOf(id), width, height, samples })
    const sizes = files.map((url, i) => {
      const data = Buffer.from(url.split(',')[1], 'base64')
      writeFileSync(join(out, `${id}${i ? '-light' : ''}.webp`), data)
      return `${Math.round(data.length / 1024)} KB`
    })
    console.log(`${id.padEnd(15)} ${sizes.join(' + ')}  ${((Date.now() - start) / 1000).toFixed(1)}s`)
  }
} finally {
  await browser.close()
}
