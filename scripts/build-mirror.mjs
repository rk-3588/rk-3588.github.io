// 构建镜像版（GitHub Pages、Cloudflare Pages、Vercel）到 dist-mirror：
// 内容与 www 相同，canonical 仍指向 www；不显示只属于 linxiksp.cn 的备案号。
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const env = { ...process.env, PUBLIC_MIRROR: 'true', DIST_DIR: 'dist-mirror' }
const run = (...args) => {
  const { status } = spawnSync(process.execPath, args, { cwd: root, env, stdio: 'inherit' })
  if (status !== 0) process.exit(status ?? 1)
}
run('node_modules/astro/bin/astro.mjs', 'build', '--outDir', 'dist-mirror')
run('scripts/verify-site.mjs')

// rk-3588.github.io 原是 Hexo 博客，两篇文章的旧网址跳到现在的博客
const moved = {
  '2026/06/09/VIM文本编辑器': 'https://www.linxiksp.cn/index.php/archives/62/',
  '2026/06/11/异或运算': 'https://www.linxiksp.cn/index.php/archives/11/'
}
for (const [from, to] of Object.entries(moved)) {
  const dir = path.join(root, 'dist-mirror', from)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>文章已搬家</title><link rel="canonical" href="${to}"><meta http-equiv="refresh" content="0; url=${to}"><a href="${to}">文章已搬到新地址</a></html>\n`
  )
}
console.log(`Mirror ready: dist-mirror (+${Object.keys(moved).length} redirects)`)
