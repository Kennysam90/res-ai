// Makes every favicon and app icon from the official logo artwork in
// media-src/brand/favicon-source.jpg (the gradient "S" mark on white):
//   favicon.ico (16, 32, 48 px), favicon.png (192 px, transparent)
//   icons/favicon-512.png (transparent master, also used by payment.resbrotherx.com)
//   icons/icon-192.png, icons/apple-touch-icon.png, icons/logo-512.png (on white)
//
//   node scripts/make-favicon.ts [optional/path/to/other-output-dir]
//
// The white background is removed: pixels close to white become transparent,
// with a soft ramp at the edges, and edge pixels take the colour of the
// nearest solid pixel so no white fringe shows on dark browser tabs.
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const ROOT = join(import.meta.dirname, '..')
const SOURCE = join(ROOT, 'media-src', 'brand', 'favicon-source.jpg')
const OUT = process.argv[2] ? join(process.cwd(), process.argv[2]) : join(ROOT, 'public')
await mkdir(join(OUT, 'icons'), { recursive: true })

/* ------------------------------------------------ cut the mark out of white */

const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const rgba = Buffer.alloc(W * H * 4)
const alpha = new Float32Array(W * H)

// "Ink" = how far a pixel is from white. The mark's colours are all strongly
// saturated (ink >= 100), the JPEG background noise stays under ~12.
const LOW = 14
const HIGH = 70
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3]
  const g = data[i * 3 + 1]
  const b = data[i * 3 + 2]
  const ink = 255 - Math.min(r, g, b)
  alpha[i] = Math.max(0, Math.min(1, (ink - LOW) / (HIGH - LOW)))
}

// Edge pixels (0 < alpha < 1) are mixed with white; give them the colour of
// the nearest fully solid pixel within a few pixels instead.
const solid = (i: number) => alpha[i] >= 1
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x
    let [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]
    if (alpha[i] > 0 && alpha[i] < 1) {
      let best = -1
      let bestD = Infinity
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          const xx = x + dx
          const yy = y + dy
          if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue
          const j = yy * W + xx
          const d = dx * dx + dy * dy
          if (solid(j) && d < bestD) {
            bestD = d
            best = j
          }
        }
      }
      if (best >= 0) [r, g, b] = [data[best * 3], data[best * 3 + 1], data[best * 3 + 2]]
    }
    rgba[i * 4] = r
    rgba[i * 4 + 1] = g
    rgba[i * 4 + 2] = b
    rgba[i * 4 + 3] = Math.round(alpha[i] * 255)
  }
}

// Tight crop around the mark, then centre it on a square canvas.
let [minX, minY, maxX, maxY] = [W, H, 0, 0]
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    if (rgba[(y * W + x) * 4 + 3] > 24) {
      minX = Math.min(minX, x)
      maxX = Math.max(maxX, x)
      minY = Math.min(minY, y)
      maxY = Math.max(maxY, y)
    }
  }
}
const cw = maxX - minX + 1
const ch = maxY - minY + 1
const cut = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } })
  .extract({ left: minX, top: minY, width: cw, height: ch })
  .png()
  .toBuffer()

/** The mark centred on a square `size` canvas, `pad` = share of the side left empty on each edge. */
async function square(size: number, pad: number, background?: string): Promise<Buffer> {
  const inner = Math.round(size * (1 - pad * 2))
  const mark = await sharp(cut).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).png().toBuffer()
  const bg = background ? background : { r: 0, g: 0, b: 0, alpha: 0 }
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: mark, gravity: 'centre' }])
    // Large icons use a dithered 256-colour palette: a quarter of the size, no visible banding.
    .png(size >= 128 ? { compressionLevel: 9, palette: true, quality: 100, dither: 1, effort: 10 } : { compressionLevel: 9 })
    .toBuffer()
}

/* ---------------------------------------------------------------- outputs */

// Browser tabs are tiny: use almost the whole square.
const ICO_SIZES = [16, 32, 48]
const frames = await Promise.all(ICO_SIZES.map((s) => square(s, s <= 16 ? 0 : 0.02)))
const header = Buffer.alloc(6 + 16 * frames.length)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(frames.length, 4)
let offset = header.length
frames.forEach((frame, i) => {
  const e = 6 + 16 * i
  header.writeUInt8(ICO_SIZES[i], e)
  header.writeUInt8(ICO_SIZES[i], e + 1)
  header.writeUInt16LE(1, e + 4)
  header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(frame.length, e + 8)
  header.writeUInt32LE(offset, e + 12)
  offset += frame.length
})
await writeFile(join(OUT, 'favicon.ico'), Buffer.concat([header, ...frames]))
await writeFile(join(OUT, 'favicon.png'), await square(192, 0.04))
await writeFile(join(OUT, 'icons', 'favicon-32.png'), await square(32, 0.02))
await writeFile(join(OUT, 'icons', 'favicon-512.png'), await square(512, 0.04))
// Home-screen and search-engine logos sit on white with breathing room.
await writeFile(join(OUT, 'icons', 'icon-192.png'), await square(192, 0.12, '#ffffff'))
await writeFile(join(OUT, 'icons', 'apple-touch-icon.png'), await square(180, 0.12, '#ffffff'))
await writeFile(join(OUT, 'icons', 'logo-512.png'), await square(512, 0.1, '#ffffff'))
console.log(`favicon: ${OUT} favicon.ico (16/32/48), favicon.png, icons/favicon-32.png, favicon-512.png, icon-192.png, apple-touch-icon.png, logo-512.png`)
