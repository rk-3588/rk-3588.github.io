import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = path.resolve(fileURLToPath(new URL('../dist/', import.meta.url)))
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'application/javascript', '.json':'application/json', '.xml':'application/xml; charset=utf-8', '.txt':'text/plain; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.gif':'image/gif', '.webp':'image/webp', '.avif':'image/avif', '.woff2':'font/woff2', '.wasm':'application/wasm' }
const server = http.createServer((request, response) => {
  response.setHeader('X-Robots-Tag', 'noindex, nofollow')
  try {
    const url = new URL(request.url, 'http://127.0.0.1')
    if (url.pathname === '/__qa/mobile') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      return response.end('<!doctype html><html lang="zh-CN"><title>手机布局预览 · 390px</title><body style="margin:0;background:#dce3eb;display:flex;justify-content:center"><iframe title="手机布局预览" src="/" style="width:390px;height:844px;border:0;background:white"></iframe></body></html>')
    }
    const pathname = decodeURIComponent(url.pathname)
    const base = path.resolve(root, '.' + pathname)
    if (base !== root && !base.startsWith(root + path.sep)) { response.writeHead(403); return response.end() }
    const file = [base, base + '.html', path.join(base, 'index.html')].find(p => fs.existsSync(p) && fs.statSync(p).isFile())
    if (!file) { response.writeHead(404, { 'Content-Type':'text/html; charset=utf-8' }); return response.end(fs.readFileSync(path.join(root, '404.html'))) }
    response.writeHead(200, { 'Content-Type':types[path.extname(file)] || 'application/octet-stream', 'Cache-Control':'no-cache' })
    if (request.method === 'HEAD') return response.end()
    fs.createReadStream(file).pipe(response)
  } catch { response.writeHead(400); response.end('Bad request') }
})
const port = Number(process.env.PORT || 4321)
server.listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`))
