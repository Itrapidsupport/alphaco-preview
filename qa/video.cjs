// Phone screen recording of the home page (crisp 2x): node qa/video.cjs <base> <out.mp4>
// Chromium + iPhone 13 emulation at DPR 2, frames via CDP Page.startScreencast (device pixels, unlike recordVideo
// which pads a 1x frame), stitched by timestamp with ffmpeg's concat demuxer into a 30 fps H.264 mp4.
const { chromium, devices } = require('playwright')
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')
;(async () => {
  const base = (process.argv[2] || 'https://itrapidsupport.github.io/capitalfire-preview/').replace(/\/?$/, '/')
  const out = process.argv[3] || '/tmp/capitalfire-mobile.mp4'
  const dir = path.join(__dirname, 'out', 'frames'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true })
  const b = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })
  const p = await ctx.newPage()
  const cdp = await ctx.newCDPSession(p)
  const frames = []
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    frames.push({ data, t: metadata.timestamp })
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {})
  })
  await p.goto(base, { waitUntil: 'networkidle' })
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 88, maxWidth: 780, maxHeight: 1688, everyNthFrame: 1 })
  await p.waitForTimeout(4200)
  const H = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  const stops = [0.07, 0.17, 0.3, 0.42, 0.55, 0.68, 0.8, 0.9, 1]
  let y = 0
  for (const s of stops) {
    const to = Math.round(H * s), from = y, steps = 60
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      await p.evaluate((v) => window.scrollTo(0, v), Math.round(from + (to - from) * e))
      await p.waitForTimeout(16)
    }
    y = to
    await p.waitForTimeout(1000)
  }
  await p.waitForTimeout(800)
  await cdp.send('Page.stopScreencast')
  const end = frames.length ? frames[frames.length - 1].t + 0.5 : 0
  let list = 'ffconcat version 1.0\n'
  frames.forEach((f, i) => {
    const fn = `f${String(i).padStart(5, '0')}.jpg`
    fs.writeFileSync(path.join(dir, fn), Buffer.from(f.data, 'base64'))
    const dur = ((frames[i + 1]?.t ?? end) - f.t).toFixed(4)
    list += `file '${fn}'\nduration ${dur}\n`
  })
  list += `file 'f${String(frames.length - 1).padStart(5, '0')}.jpg'\n`
  fs.writeFileSync(path.join(dir, 'list.txt'), list)
  await b.close()
  const ff = process.env.FFMPEG || 'ffmpeg'
  execFileSync(ff, ['-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', 'fps=30,scale=780:1688:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium', '-movflags', '+faststart', out], { stdio: 'ignore' })
  console.log('video', out, frames.length, 'frames')
})()
