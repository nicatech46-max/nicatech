import { readFile, readdir, writeFile } from 'node:fs/promises'
import { basename, extname, resolve } from 'node:path'

const distDir = resolve('dist')
const outputPath = resolve('Bilwi-Turismo-Movil.html')

const mimeTypes = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

async function asDataUri(path) {
  const extension = extname(path).toLowerCase()
  const mime = mimeTypes[extension] || 'application/octet-stream'
  const content = await readFile(path)
  return `data:${mime};base64,${content.toString('base64')}`
}

async function inlineCssImages(css, cssDir) {
  const matches = [...css.matchAll(/url\((['"]?)([^'")]+)\1\)/g)]
  let result = css

  for (const match of matches) {
    const resource = match[2]
    if (/^(data:|https?:|#)/.test(resource)) continue

    const dataUri = await asDataUri(resolve(cssDir, resource))
    result = result.replace(match[0], `url("${dataUri}")`)
  }

  return result
}

let html = await readFile(resolve(distDir, 'index.html'), 'utf8')
const scriptSrc = html.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)?.[1]
const appCssHref = html.match(/<link rel="stylesheet" crossorigin href="([^"]+)">/)?.[1]

if (!scriptSrc || !appCssHref) {
  throw new Error('No se encontraron los recursos compilados de Vite.')
}

let appScript = await readFile(resolve(distDir, scriptSrc.replace(/^\.\//, '')), 'utf8')
const appCss = await readFile(resolve(distDir, appCssHref.replace(/^\.\//, '')), 'utf8')
const imageNames = await readdir(resolve(distDir, 'images'))

for (const imageName of imageNames) {
  const dataUri = await asDataUri(resolve(distDir, 'images', imageName))
  appScript = appScript.split(`./images/${imageName}`).join(dataUri)
}

let leafletCss = await readFile(
  resolve('node_modules/leaflet/dist/leaflet.css'),
  'utf8',
)
leafletCss = await inlineCssImages(
  leafletCss,
  resolve('node_modules/leaflet/dist'),
)

const favicon = await asDataUri(resolve(distDir, 'favicon.svg'))

html = html
  .replace(/<link rel="preconnect"[^>]*>\s*/g, '')
  .replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>\s*/g, '')
  .replace(
    /<link rel="stylesheet" href="https:\/\/unpkg\.com\/leaflet[^>]*>/,
    () => `<style>${leafletCss}</style>`,
  )
  .replace(
    /<link rel="icon" type="image\/svg\+xml" href="[^"]+" \/>/,
    () => `<link rel="icon" type="image/svg+xml" href="${favicon}" />`,
  )
  .replace(
    /<script type="module" crossorigin src="[^"]+"><\/script>/,
    '',
  )
  .replace(
    /<link rel="stylesheet" crossorigin href="[^"]+">/,
    () => `<style>${appCss.replaceAll('</style', '<\\/style')}</style>`,
  )
  .replace(
    '</body>',
    () => `<script>${appScript.replaceAll('</script', '<\\/script')}</script>\n  </body>`,
  )

await writeFile(outputPath, html, 'utf8')

const sizeMb = Buffer.byteLength(html) / 1024 / 1024
console.log(`Archivo móvil creado: ${basename(outputPath)} (${sizeMb.toFixed(1)} MB)`)
