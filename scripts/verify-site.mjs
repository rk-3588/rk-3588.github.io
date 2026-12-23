// 构建后检查：页面范围、站内资源、备案号、canonical 与博客入口。
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const site = process.env.SITE_URL || 'https://www.linxiksp.cn'
const mirror = process.env.PUBLIC_MIRROR === 'true'
const dist = fileURLToPath(new URL(`../${process.env.DIST_DIR || 'dist'}/`, import.meta.url))
const read = (file) => fs.readFileSync(path.join(dist, file), 'utf8')
const exists = (url) => {
  const base = path.join(dist, decodeURIComponent(url))
  return [base, `${base}.html`, path.join(base, 'index.html')].some(
    (file) => fs.existsSync(file) && fs.statSync(file).isFile()
  )
}

const pages = fs.readdirSync(dist, { recursive: true }).map((f) => String(f).replaceAll('\\', '/')).filter((f) => f.endsWith('.html'))
assert.deepEqual(pages.sort(), ['404.html', 'en/index.html', 'index.html'], 'Unexpected set of pages')

const broken = []
for (const page of pages) {
  for (const [, value] of read(page).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(#|mailto:|data:)/.test(value)) continue
    const url = new URL(value.replaceAll('&amp;', '&'), site)
    if (url.origin === new URL(site).origin && !url.pathname.startsWith('/index.php') && !exists(url.pathname))
      broken.push(`${page}: ${url.pathname}`)
  }
}
assert.deepEqual(broken, [], 'Broken internal links or assets')

for (const [page, url, lang, other] of [
  ['index.html', '/', 'zh-CN', '/en'],
  ['en/index.html', '/en', 'en', '/']
]) {
  const html = read(page)
  assert(html.includes(`<link rel="canonical" href="${new URL(url, site)}"`), `${page}: wrong canonical URL`)
  assert(new RegExp(`<html lang="${lang}"`).test(html), `${page}: wrong lang`)
  assert(html.includes(`href="${other}" hreflang=`), `${page}: language switch is missing`)
  assert.equal(/辽ICP备2026001376号|辽公网安备/.test(html), !mirror, `${page}: ICP number must be on www only`)
  assert(html.includes('href="https://www.linxiksp.cn/index.php"'), `${page}: blog link is missing`)
  const listed = html.match(/<p class="home-deployments"[\s\S]*?<\/p>/)?.[0] ?? ''
  assert.equal((listed.match(/<a /g) ?? []).length, 4, `${page}: unexpected deployment links`)
  assert(html.includes('id="about"') && html.includes(`href="${url}#about"`), `${page}: About link is broken`)
}
assert(exists('images/social-card.png') && exists('sitemap-index.xml') && exists('robots.txt'))
console.log(`${mirror ? 'Mirror' : 'Site'} verified: ${pages.join(', ')}; canonical ${site}`)
