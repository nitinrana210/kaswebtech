import { useRef, useState } from 'react'
import { A11y, Mousewheel } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import projects from '../../assets/projects.json'
import useReducedMotion from '../../hooks/useReducedMotion.js'

const filters = ['All', 'Landing Pages', 'Shopify', 'Wix', 'Webflow', 'WordPress', 'E-Commerce', 'Automation']
const edgeOffset = () => window.innerWidth <= 991 ? window.innerWidth * 0.07 : 54
const cardGap = () => Math.max(16, Math.min(34, window.innerWidth * 0.019))

export default function PortfolioSection() {
  const [filter, setFilter] = useState('All')
  const [opened, setOpened] = useState(null)
  const [progress, setProgress] = useState(0)
  const [overflow, setOverflow] = useState(true)
  const instance = useRef(null)
  const reduced = useReducedMotion()
  const visible = projects.filter((project) => filter === 'All' || project.tags[0] === filter || (filter === 'E-Commerce' && (project.tags[0] === 'Shopify' || ['Sinko Pets', 'Brandlift'].includes(project.name))))
  function updateProgress(swiper) {
    if (swiper.destroyed) return
    const fraction = Math.min(1, swiper.width / (swiper.virtualSize + edgeOffset()))
    setOverflow(!swiper.isLocked)
    setProgress(100 * (fraction + Math.max(0, Math.min(1, swiper.progress)) * (1 - fraction)))
  }
  function selectFilter(item) { setFilter(item); setOpened(null) }
  return <section className="nr-portfolio-section" id="portfolio">
    <div className="nr-portfolio-pink" /><div className="nr-portfolio-yellow" />
    <div className="nr-studio-container">
      <div className="nr-portfolio-intro">
        <h2 className="nr-portfolio-title">Featured Projects</h2>
        <p className="nr-portfolio-introduction">Explore the websites, Shopify stores and digital experiences we’ve built. Take a closer look at the design and development behind each project.</p>
        <div className="nr-portfolio-tabs" role="group" aria-label="Filter projects">
          {filters.map((item) => <button type="button" key={item} className="nr-portfolio-filter" aria-pressed={filter === item} onClick={() => selectFilter(item)}>{item}</button>)}
        </div>
      </div>
    </div>
    <Swiper key={filter} id="nr-projects" className="nr-portfolio-track kas-project-swiper" modules={[A11y, Mousewheel]} slidesPerView="auto" rewind grabCursor watchOverflow
      mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
      speed={reduced ? 0 : 480} spaceBetween={cardGap()} slidesOffsetBefore={edgeOffset} slidesOffsetAfter={edgeOffset}
      a11y={{ containerMessage: 'Featured projects', scrollOnFocus: false }}
      onSwiper={(swiper) => { instance.current = swiper; updateProgress(swiper) }}
      onBeforeResize={(swiper) => { swiper.params.spaceBetween = cardGap() }}
      onSetTranslate={updateProgress} onResize={updateProgress} onLock={updateProgress} onUnlock={updateProgress}
      onBeforeDestroy={(swiper) => { if (instance.current === swiper) instance.current = null }}
      onKeyDown={(event) => {
        if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return
        event.preventDefault()
        instance.current?.[event.key === 'ArrowRight' ? 'slideNext' : 'slidePrev']()
      }}>
      {visible.map((project) => <SwiperSlide tag="article" className="nr-portfolio-card" key={project.name} data-open={opened === project.name ? '' : undefined}
        onClick={(event) => { if (!event.target.closest('a')) setOpened(opened === project.name ? null : project.name) }}
        onPointerLeave={(event) => { if (event.pointerType === 'mouse') setOpened(null) }}>
        <img src={project.image} alt={`${project.name} project preview`} className="nr-portfolio-image" loading="lazy" draggable="false" />
        <div className="nr-portfolio-shade" />
        <div className="nr-portfolio-tags">{project.tags.map((tag) => <div className="nr-portfolio-type" key={tag}>{tag}</div>)}</div>
        <div className="nr-portfolio-content"><h3 className="nr-portfolio-name">{project.name}</h3><p className="nr-portfolio-description">{project.description}</p><a rel="noopener noreferrer" target="_blank" href={project.href} className="nr-portfolio-visit" aria-label={`Visit Website — ${project.name}`}>Visit Website</a></div>
      </SwiperSlide>)}
    </Swiper>
    <div className="nr-portfolio-controls" hidden={!overflow}>
      <button type="button" className="nr-portfolio-previous" aria-label="Previous projects" onClick={() => instance.current?.slidePrev()} />
      <div className="nr-portfolio-progress"><div className="nr-portfolio-position" style={{ width: `${progress}%` }} /></div>
      <button type="button" className="nr-portfolio-next" aria-label="Next projects" onClick={() => instance.current?.slideNext()} />
    </div>
  </section>
}
