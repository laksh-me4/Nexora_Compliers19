import { copyFile, mkdir, readFile, rm } from 'node:fs/promises'

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)
const source = new URL('index.html', root)

await rm(dist, { recursive: true, force: true })
await mkdir(new URL('downloads/', dist), { recursive: true })
await copyFile(source, new URL('index.html', dist))
await copyFile(source, new URL('downloads/Nexora.html', dist))

const categories = ['smartphones', 'laptops', 'headphones', 'smartwatches', 'tablets', 'accessories']
const html = await readFile(source, 'utf8')
const inventory = JSON.parse(html.match(/<script type="application\/json" id="catalogue-data">([\s\S]*?)<\/script>/)[1])
const routes = [
  'catalogue', 'pc-builder', 'offers',
  ...inventory.map(([slug]) => 'products/' + slug),
  ...categories.map(category => 'product/category-' + category),
  'wishlist', 'cart', 'login', 'profile', 'orders',
]
for (const pathname of routes) {
  const route = new URL(pathname + '/', dist)
  await mkdir(route, { recursive: true })
  await copyFile(source, new URL('index.html', route))
}
