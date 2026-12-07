// v2 QA: fonts (computed, every element), italic, overflow, broken imgs, image sharpness vs DPR, transfer weight.
// node qa/v2check.cjs <base> <out.json>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path')
const base = (process.argv[2] || 'http://localhost:4190/alphaco-preview/').replace(/\/?$/, '/')
const ROUTES = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'dist', 'routes.json'), 'utf8'))
const DEV = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 },
  tablet: { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
}
;(async () => {
  const b = await chromium.launch(); const res = []
  for (const [d, ctxo] of Object.entries(DEV)) {
    const ctx = await b.newContext(ctxo)
    for (const r of ROUTES) {
      const p = await ctx.newPage(); let bytes = 0; const errs = []
      const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable')
      cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength })
      p.on('pageerror', (e) => errs.push(String(e)))
      const url = base + (r === '/' ? '' : r.replace(/^\//, '') + '/')
      await p.goto(url, { waitUntil: 'load' })
      const H = await p.evaluate(() => document.documentElement.scrollHeight)
      for (let y = 0; y < H; y += 500) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(120) }
      await p.waitForTimeout(1500); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500)
      const info = await p.evaluate(() => {
        const fams = {}; let italic = []
        for (const el of document.querySelectorAll('body *')) {
          if (!el.childNodes.length || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue
          const cs = getComputedStyle(el); const f = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim()
          fams[f] = (fams[f] || 0) + 1
          if (cs.fontStyle !== 'normal') italic.push(el.tagName + ':' + el.textContent.trim().slice(0, 30))
        }
        const imgs = [...document.querySelectorAll('img')].map((i) => {
          const r = i.getBoundingClientRect()
          const m = (i.currentSrc || '').match(/-(\d+)\.(avif|webp)$/)
          // object-cover: needed px = max(rendered w, rendered h * natural aspect)
          const need = Math.max(r.width, r.height * (i.naturalWidth / (i.naturalHeight || 1))) * devicePixelRatio
          return { src: (i.currentSrc || '').split('/').pop(), ok: i.complete && i.naturalWidth > 0, served: m ? +m[1] : i.naturalWidth, need: Math.round(need), w: Math.round(r.width), loading: i.loading }
        })
        const ov = document.documentElement.scrollWidth > innerWidth
        const loaded = document.fonts ? [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family + ' ' + f.weight) : []
        return { fams, italic: italic.slice(0, 5), imgs, ov, loaded, h1: document.querySelectorAll('h1').length }
      })
      res.push({ d, r, mb: +(bytes / 1048576).toFixed(2), errs, ...info })
      console.log(d, r, (bytes / 1048576).toFixed(2) + 'MB', JSON.stringify(info.fams), info.italic.length ? 'ITALIC ' + info.italic : '', info.ov ? 'OVERFLOW' : '',
        info.imgs.filter((i) => !i.ok && i.loading !== 'lazy').length ? 'BROKEN' : '', 'soft:', info.imgs.filter((i) => i.ok && i.served < i.need * 0.95 && i.served < 5120).map((i) => `${i.src}<${i.need}`).join(' '), errs.length ? 'ERR ' + errs[0] : '')
      if (d === 'desktop' || r === '/') await p.screenshot({ path: path.join(__dirname, 'out', 'v2', `${r === '/' ? 'home' : r.replace(/\//g, '_')}-${d}.png`) })
      await p.close()
    }
    await ctx.close()
  }
  fs.writeFileSync(process.argv[3] || path.join(__dirname, 'out', 'v2.json'), JSON.stringify(res, null, 1)); await b.close()
})()
