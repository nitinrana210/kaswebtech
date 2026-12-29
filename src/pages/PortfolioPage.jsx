import { useEffect, useRef, useState } from 'react'
import content from '../assets/portfolio.json'
import useReducedMotion from '../hooks/useReducedMotion.js'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import '../styles/portfolio.css'

const batchSize = 8

export default function PortfolioPage() {
  const [category, setCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(batchSize)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [started, setStarted] = useState(false)
  const video = useRef(null)
  const grid = useRef(null)
  const reduced = useReducedMotion()
  const matching = content.projects.filter((project) => category === 'all' || project.categories.includes(category))
  const shown = new Set(matching.slice(0, visibleCount))
  const hasMore = matching.length > visibleCount

  useEffect(() => { if (reduced) setPlaying(false) }, [reduced])
  useEffect(() => {
    if (playing) video.current?.play().catch(() => setPlaying(false))
    else video.current?.pause()
  }, [playing])

  function select(next) { setCategory(next); setVisibleCount(batchSize) }
  function showMore(event) {
    const next = matching[visibleCount]
    const focusNew = event.detail === 0 || visibleCount + batchSize >= matching.length
    setVisibleCount((count) => count + batchSize)
    if (focusNew && next) requestAnimationFrame(() => {
      const index = content.projects.indexOf(next)
      grid.current?.querySelector(`[data-project="${index}"] h3`)?.focus({ preventScroll: true })
    })
  }

  return <div className="kas-p2-page">
    <section className="kas-p2-hero">
      <div aria-hidden="true" className="kas-p2-media">
        <img src={content.poster} loading="eager" alt="" className="kas-p2-poster" />
        <div className="w-embed">
          <video ref={video} className="kas-p2-banner-video" muted loop playsInline preload="metadata" aria-hidden="true" data-started={started ? 'true' : undefined}
            onPlaying={() => { setStarted(true); setPlaying(true) }} onPause={() => setPlaying(false)} onError={() => { setStarted(false); setPlaying(false) }}>
            <source src={content.video} type="video/mp4" />
          </video>
        </div>
      </div>
      <div aria-hidden="true" className="kas-p2-hero-shade" />
      <h1 className="kas-p2-title">{content.title}</h1>
      <p className="kas-p2-hero-description">{content.heroDescription}</p>
      <a href="#portfolio-2-work" className="kas-p2-explore">Explore Projects <DirectionIcon angle={90} /></a>
      <button type="button" className="kas-p2-play w-button" data-video-ready="true" aria-label={playing ? 'Pause background animation' : 'Play background animation'} onClick={() => setPlaying(!playing)}>{playing ? 'Ⅱ' : '▶'}</button>
    </section>
    <section id="portfolio-2-work" className="kas-p2-work">
      <div aria-hidden="true" className="kas-p2-pink" /><div aria-hidden="true" className="kas-p2-yellow" />
      <div className="kas-p2-work-inner">
        <p className="kas-p2-kicker">Portfolio</p>
        <h2 className="kas-p2-heading">{content.heading}</h2>
        <p className="kas-p2-intro">{content.intro}</p>
        <div className="kas-p2-filters" aria-label="Filter by platform" role="group">
          {content.filters.map((filter) => <button type="button" className="kas-p2-filter w-button" key={filter.category} data-category={filter.category} aria-pressed={category === filter.category} onClick={() => select(filter.category)}>{filter.label}</button>)}
        </div>
        <div ref={grid} className="kas-p2-grid" id="portfolio-2-projects">
          {content.projects.map((project, index) => <article className="kas-p2-card" key={`${project.title}-${index}`} hidden={!shown.has(project)} data-project={index} data-categories={project.categories.join(',')}>
            <img src={project.image} alt={project.alt} loading={index < batchSize ? 'eager' : 'lazy'} className="kas-p2-card-image" />
            <div aria-hidden="true" className="kas-p2-card-shade" />
            <div className="kas-p2-tags">{project.tags.map((tag) => <span key={tag} className="kas-p2-tag">{tag}</span>)}</div>
            <div className="kas-p2-card-content">
              <h3 tabIndex={-1} className="kas-p2-card-title">{project.title}</h3>
              {project.description && <p className="kas-p2-card-description">{project.description}</p>}
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="kas-p2-card-link">{project.linkLabel.replace(/[↗→]\s*$/, '')}<DirectionIcon angle={-45} /></a>
            </div>
          </article>)}
        </div>
        <button type="button" className="kas-p2-more w-button" hidden={!hasMore} aria-controls="portfolio-2-projects" onClick={showMore}>Show More Projects</button>
      </div>
    </section>
    <section className="kas-p2-cta">
      <div><p className="kas-p2-cta-label">{content.ctaLabel}</p><h2 className="kas-p2-cta-title">{content.ctaLead}<span className="kas-p2-cta-accent">{content.ctaAccent}</span></h2></div>
      <a href={content.ctaLink} className="kas-p2-start">{content.ctaLinkLabel.replace(/→\s*$/, '')}<DirectionIcon /></a>
    </section>
  </div>
}
