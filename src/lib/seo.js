import { seoPages, seoSite } from '../config/seo.js'

export function getPageSeo(pathname) {
  const path = (pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/')
  const page = seoPages[path] || seoPages['/']
  const canonical = new URL(page.canonical || path, `${seoSite.url}/`)
  canonical.search = ''
  canonical.hash = ''
  return {
    ...page,
    canonical: canonical.href,
    keywords: Array.isArray(page.keywords) ? page.keywords.join(', ') : page.keywords || '',
    image: new URL(page.image || seoSite.defaultImage, `${seoSite.url}/`).href,
    imageAlt: page.imageAlt || seoSite.defaultImageAlt,
    type: page.type || 'website',
    robots: page.robots || seoSite.robots,
  }
}

// These definitions are used by both the browser and generated HTML files.
export function getSeoTags(seo) {
  const tags = [
    { name: 'description', content: seo.description },
    { name: 'keywords', content: seo.keywords },
    { name: 'robots', content: seo.robots },
    { property: 'og:type', content: seo.type },
    { property: 'og:site_name', content: seoSite.name },
    { property: 'og:title', content: seo.title },
    { property: 'og:description', content: seo.description },
    { property: 'og:url', content: seo.canonical },
    { property: 'og:image', content: seo.image },
    { property: 'og:image:alt', content: seo.imageAlt },
    { name: 'twitter:card', content: seoSite.twitterCard },
    { name: 'twitter:title', content: seo.title },
    { name: 'twitter:description', content: seo.description },
    { name: 'twitter:image', content: seo.image },
    { name: 'twitter:image:alt', content: seo.imageAlt },
  ]
  if (seoSite.googleSiteVerification) tags.push({ name: 'google-site-verification', content: seoSite.googleSiteVerification })
  return tags
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character])
}

export function renderSeoHead(pathname) {
  const seo = getPageSeo(pathname)
  return [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...getSeoTags(seo).map((tag) => `<meta ${tag.name ? 'name' : 'property'}="${escapeHtml(tag.name || tag.property)}" content="${escapeHtml(tag.content)}" />`),
    `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`,
  ].join('\n    ')
}
