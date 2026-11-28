import { chromium } from 'playwright-chromium'
import fs from 'node:fs/promises'
import path from 'node:path'

const base = process.argv[2] || 'http://127.0.0.1:8800'
const outdir = process.argv[3] || '/tmp/shots'
const pages = (process.argv[4] || '').trim()
const repo = '/Users/xuliang/MyPhdThesis/DarkSHINE_Defence/Defence'
await fs.mkdir(outdir, { recursive: true })

const main = await fs.readFile(path.join(repo, 'slides.md'), 'utf8')
const srcs = [...main.matchAll(/src:\s*\.\/(slides\/[^\s]+)/g)].map(m => m[1])
const clicks = []
for (const s of srcs) {
  const txt = await fs.readFile(path.join(repo, s), 'utf8')
  const m = txt.match(/^clicks:\s*(\d+)/m)
  clicks.push(m ? Number(m[1]) : 0)
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 980, height: 552 }, deviceScaleFactor: 2, colorScheme: 'dark' })
const errors = []
page.on('pageerror', e => errors.push(String(e)))
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })

const list = pages ? pages.split(',').map(Number) : srcs.map((_, i) => i + 1)
const report = []
await page.goto(base + '/?static=1', { waitUntil: 'networkidle' })
for (const i of list) {
  const n = clicks[i - 1] ?? 0
  // navigate to page 1 then jump
  await page.goto(`${base}/?static=1#/${i}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(700)
  const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'))
  if (!isDark) { await page.click('.theme-toggle').catch(()=>{}); await page.waitForTimeout(500) }
  await page.evaluate(() => document.fonts.ready)
  for (const c of n > 0 ? [0, n] : [0]) {
    if (c > 0) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(450) }
    await page.addStyleTag({ content: '*{animation:none!important;transition:none!important} .slidev-nav-controls,.slidev-drawing-controls{display:none!important}' })
    const name = `${String(i).padStart(2, '0')}_c${c}.png`
    await page.screenshot({ path: path.join(outdir, name) })
    const probe = await page.evaluate(() => {
      const pages = [...document.querySelectorAll('.slidev-page')].filter(e => e.getBoundingClientRect().width > 10)
      const slide = pages[0]
      if (!slide) return { bad: [{ text: 'NO ACTIVE SLIDE' }], clipped: [] }
      const r = slide.getBoundingClientRect()
      const bad = []
      for (const el of slide.querySelectorAll('*')) {
        const txt = el.textContent && el.textContent.trim()
        if (!txt) continue
        const b = el.getBoundingClientRect()
        if (b.width === 0 || b.height === 0) continue
        const dx = Math.max(0, b.right - r.right, r.left - b.left)
        const dy = Math.max(0, b.bottom - r.bottom, r.top - b.top)
        if (dx > 2 || dy > 2) bad.push({ tag: el.tagName, cls: String(el.className || '').slice(0, 50), text: txt.slice(0, 50), dx: Math.round(dx), dy: Math.round(dy) })
      }
      const clipped = []
      for (const el of slide.querySelectorAll('*')) {
        const st = getComputedStyle(el)
        if (el.clientHeight > 20 && el.scrollHeight > el.clientHeight + 6 && /hidden/.test(st.overflowY)) clipped.push({ cls: String(el.className || '').slice(0, 50), sh: el.scrollHeight, ch: el.clientHeight })
        if (el.clientWidth > 20 && el.scrollWidth > el.clientWidth + 6 && /hidden/.test(st.overflowX)) clipped.push({ cls: String(el.className || '').slice(0, 50), sw: el.scrollWidth, cw: el.clientWidth })
      }
      return { bad: bad.slice(0, 10), clipped: clipped.slice(0, 10) }
    })
    if (probe.bad.length || probe.clipped.length) report.push({ page: i, click: c, ...probe })
  }
}
await browser.close()
console.log(JSON.stringify({ report, errors: errors.slice(0, 20) }, null, 1))
