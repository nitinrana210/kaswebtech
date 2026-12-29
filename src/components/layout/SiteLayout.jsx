import { useLayoutEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import SeoMetadata from './SeoMetadata.jsx'
import Footer from './Footer.jsx'
import useInitialLoader from '../../hooks/useInitialLoader.js'

export default function SiteLayout() {
  useInitialLoader()
  const { pathname, hash } = useLocation()
  const portfolio = pathname === '/portfolio'
  const innerPage = !portfolio && pathname !== '/'
  const slug = pathname.split('/')[1]
  useLayoutEffect(() => {
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return <><SeoMetadata /><Header /><main id={portfolio ? 'portfolio-content' : innerPage ? `${slug}-top` : 'nr-studio-home'} className={portfolio ? 'kas-p2-main' : innerPage ? `reference-page reference-page--${slug}` : 'nr-studio-home'}><Outlet /></main><Footer /></>
}
