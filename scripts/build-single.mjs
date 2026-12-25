// Đóng gói game thành một file HTML duy nhất (Gio-Trung.html) để mở bằng cách nhấp đúp, không cần server.
import { build } from 'vite'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const outDir = 'dist-single'
await build({ base: './', logLevel: 'warn', build: { outDir, emptyOutDir: true, rollupOptions: { output: { inlineDynamicImports: true } } } })

let html = readFileSync(join(outDir, 'index.html'), 'utf8')
const asset = (path) => readFileSync(join(outDir, path), 'utf8')
html = html.replace(/<script type="module" crossorigin src="\.\/([^"]+)"><\/script>/, (_, path) => `<script type="module">${asset(path).replace(/<\/script/gi, '<\\/script')}</script>`)
html = html.replace(/<link rel="stylesheet" crossorigin href="\.\/([^"]+)">/, (_, path) => `<style>${asset(path).replace(/<\/style/gi, '<\\/style')}</style>`)
if (/(src|href)="\.\/assets\//.test(html)) throw new Error('Còn asset chưa được nhúng vào file HTML.')

writeFileSync('Gio-Trung.html', html)
rmSync(outDir, { recursive: true, force: true })
console.log(`Gio-Trung.html — ${(html.length / 1024).toFixed(0)} kB`)
