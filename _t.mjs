import { chromium } from 'playwright-chromium'
const b = await chromium.launch()
for (const cs of ['dark','light']) {
  const ctx = await b.newContext({viewport:{width:980,height:552}, colorScheme: cs})
  const p = await ctx.newPage()
  await p.goto('http://127.0.0.1:8800/#/6',{waitUntil:'networkidle'}); await p.waitForTimeout(900)
  console.log(cs, await p.evaluate(()=>document.documentElement.className + ' | ' + (document.querySelector('#app')?.className||'')))
  await ctx.close()
}
const ctx = await b.newContext({viewport:{width:980,height:552}})
const p = await ctx.newPage()
await p.goto('http://127.0.0.1:8800/?theme=dark#/6',{waitUntil:'networkidle'}); await p.waitForTimeout(900)
console.log('theme=dark', await p.evaluate(()=>document.documentElement.className))
await b.close()
