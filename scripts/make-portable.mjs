import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const indexPath = resolve('dist/index.html')
let html = await readFile(indexPath, 'utf8')

html = html.replace(
  /<script type="module" crossorigin src="([^"]+)"><\/script>/,
  '<script defer src="$1"></script>',
)

html = html.replace(
  /<link rel="stylesheet" crossorigin href="([^"]+)">/,
  '<link rel="stylesheet" href="$1">',
)

await writeFile(indexPath, html, 'utf8')

console.log('Versión portátil preparada en dist/index.html')
