// GitHub Pages has no SPA rewrites: a direct hit on /agents/homesignal is served from
// 404.html with status 404, which search engines and ad networks treat as a broken page.
// Copying index.html into a folder per route makes those URLs answer 200.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

const variantsSource = readFileSync(join(root, 'src/agentVariants.js'), 'utf8')
const variantIds = [...variantsSource.matchAll(/^\s{4}id: '([a-z]+)'/gm)].map((m) => m[1])
if (variantIds.length === 0) throw new Error('No landing variants found in src/agentVariants.js')

const routes = ['experience', 'agents', ...variantIds.map((id) => `agents/${id}`)]
for (const route of routes) {
  mkdirSync(join(dist, route), { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dist, route, 'index.html'))
}
console.log(`SPA routes: ${routes.map((r) => '/' + r).join(', ')}`)
