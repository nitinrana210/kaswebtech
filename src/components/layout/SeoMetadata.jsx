import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoSite } from '../../config/seo.js'
import { getPageSeo, getSeoTags } from '../../lib/seo.js'

export default function SeoMetadata() {
  const { pathname } = useLocation()
  const seo = getPageSeo(pathname)
  useLayoutEffect(() => {
    document.title = seo.title
    document.documentElement.lang = seoSite.language
    getSeoTags(seo).forEach((tag) => {
      const attribute = tag.name ? 'name' : 'property'
      const key = tag[attribute]
      const matches = [...document.head.querySelectorAll(`meta[${attribute}="${key}"]`)]
      const element = matches.shift() || document.head.appendChild(document.createElement('meta'))
      matches.forEach((duplicate) => duplicate.remove())
      element.setAttribute(attribute, key)
      element.content = tag.content
    })
    const links = [...document.head.querySelectorAll('link[rel="canonical"]')]
    const canonical = links.shift() || document.head.appendChild(document.createElement('link'))
    links.forEach((duplicate) => duplicate.remove())
    canonical.rel = 'canonical'
    canonical.href = seo.canonical
  }, [seo])
  return null
}
