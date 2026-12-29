import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seoPages, seoSite } from '../src/config/seo.js'
import { escapeHtml, getPageSeo, renderSeoHead } from '../src/lib/seo.js'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const sourceOnly = process.argv.includes('--source')
const output = path.join(projectRoot, sourceOnly ? 'public' : 'dist')
const templatePath = path.join(projectRoot, sourceOnly ? 'index.html' : 'dist/index.html')
const template = await readFile(templatePath, 'utf8')
const managedHead = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/
if (!managedHead.test(template)) throw new Error(`Missing SEO markers in ${templatePath}`)
const render = (route) => template.replace(managedHead, `<!-- seo:start -->\n    ${renderSeoHead(route)}\n    <!-- seo:end -->`)

if (sourceOnly) {
  await writeFile(templatePath, render('/'))
} else {
  for (const route of Object.keys(seoPages)) {
    const relative = route === '/' ? 'index.html' : `${route.slice(1)}/index.html`
    const target = path.resolve(output, relative)
    if (!target.startsWith(`${path.resolve(output)}${path.sep}`)) throw new Error(`Invalid SEO route: ${route}`)
    await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, render(route))
  }
}

const urls = [...new Set(Object.keys(seoPages).filter((route) => !getPageSeo(route).robots.includes('noindex')).map((route) => getPageSeo(route).canonical))]
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`
await mkdir(output, { recursive: true })
await writeFile(path.join(output, 'sitemap.xml'), sitemap)
await writeFile(path.join(output, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', seoSite.url).href}\n`)
console.log(sourceOnly ? 'Updated default SEO, robots.txt and sitemap.xml from src/config/seo.js.' : `Generated SEO HTML for ${Object.keys(seoPages).length} routes, plus robots.txt and sitemap.xml.`)
