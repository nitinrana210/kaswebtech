import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import useReducedMotion from '../hooks/useReducedMotion.js'
import { appDetails, appDetailMedia } from '../data/appDetails.js'
import '../styles/pages/app-detail.css'

const featurePaths = [
  'M4 4h16v12H9l-5 4z M8 9h8M8 12h5',
  'M12 2l2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z',
  'M3 3v18h18M7 16v-4m5 4V7m5 9v-6',
]

function StoreLink({ app, className }) {
  return <a href={app.shopifyUrl} className={className} target="_blank" rel="noopener noreferrer">
    View on Shopify <DirectionIcon angle={-45} />
  </a>
}

function AppDetailContent({ app }) {
  const video = useRef(null)
  const preview = useRef(null)
  const previewTrigger = useRef(null)
  const reducedMotion = useReducedMotion()
  const [paused, setPaused] = useState(true)
  const catalogue = Object.values(appDetails)
  const currentIndex = catalogue.findIndex((item) => item.slug === app.slug)
  const related = [1, 2, 3].map((offset) => catalogue[(currentIndex + offset) % catalogue.length])

  useEffect(() => {
    const element = video.current
    if (reducedMotion) element.pause()
    else element.play().catch(() => setPaused(true))
    return () => element.pause()
  }, [reducedMotion])

  async function toggleVideo() {
    if (video.current.paused) {
      try { await video.current.play() } catch { setPaused(true) }
    } else video.current.pause()
  }

  return <div className="nr-feedback-page app-detail-page">
    <section className="nr-feedback-stage">
      <div className="nr-feedback-film">
        <video ref={video} src={appDetailMedia.background} className="nr-feedback-video" autoPlay={!reducedMotion} muted playsInline loop preload="auto" aria-hidden="true" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
        <div className="nr-feedback-shade" />
      </div>
      <button id="nr-feedback-motion-control" type="button" className="nr-feedback-motion" aria-label={`${paused ? 'Play' : 'Pause'} background video`} onClick={toggleVideo}>
        <svg aria-hidden="true" viewBox="0 0 20 20" className="nr-feedback-control-icon">
          <path d="M4 3h4v14H4zM12 3h4v14h-4z" className="nr-feedback-pause" style={{ display: paused ? 'none' : 'block' }} />
          <path d="M5 2L18 10L5 18Z" className="nr-feedback-play" style={{ display: paused ? 'block' : 'none' }} />
        </svg>
      </button>
      <div className="nr-feedback-intro">
        <div className="nr-feedback-tag"><img src={app.icon} loading="eager" alt="" className="nr-feedback-icon" />Shopify App</div>
        <h1 className="nr-feedback-title">{app.name}</h1>
        <p className="nr-feedback-copy">{app.description}</p>
        <div className="nr-feedback-actions">
          <StoreLink app={app} className="nr-feedback-white-button" />
          <a href="#pricing" className="nr-feedback-pricing-link">See pricing <DirectionIcon angle={90} /></a>
        </div>
      </div>
      <button ref={previewTrigger} type="button" className="nr-feedback-art" aria-label={`Enlarge ${app.name} screenshot`} aria-haspopup="dialog" aria-controls="app-detail-preview" onClick={() => preview.current.showModal()}>
        <div className="nr-feedback-window"><span className="nr-feedback-dots" aria-hidden="true">● ● ●</span></div>
        <img src={app.screenshot} loading="eager" alt={`${app.name} app interface`} className="nr-feedback-screen" />
        <span className="nr-feedback-zoom" aria-hidden="true">⤢</span>
      </button>
    </section>

    <section className="nr-feedback-features">
      <h2 className="nr-feedback-heading">Key <span className="nr-feedback-accent">Features</span></h2>
      <div className="nr-feedback-grid">
        {app.features.map((feature, index) => <div key={feature} className={`nr-feedback-tile nr-feedback-${['green', 'violet', 'blue'][index]}`}>
          <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className="nr-feedback-feature-icon"><path d={featurePaths[index]} /></svg>
          {feature}
        </div>)}
      </div>
    </section>

    <section id="pricing" className="nr-feedback-center">
      <h2 className="nr-feedback-heading">Plans &amp; <span className="nr-feedback-accent">Pricing</span></h2>
      <p className="nr-feedback-copy">Compare plans for {app.name}. Confirm current pricing and limits on Shopify.</p>
      <div className="nr-feedback-plans">
        {app.plans.length ? app.plans.map((plan) => <article className={`nr-feedback-plan${plan.highlighted ? ' nr-feedback-highlight' : ''}`} key={plan.name}>
          <h3 className="nr-feedback-tier">{plan.name}</h3>
          <div className="nr-feedback-price">{plan.price}{plan.period && <small className="nr-feedback-period">{plan.period}</small>}</div>
          <ul className="nr-feedback-list">
            {plan.features.map((feature) => <li className="nr-feedback-benefit" key={feature}><span aria-hidden="true">✓ &nbsp;</span>{feature}</li>)}
          </ul>
          <StoreLink app={app} className="nr-feedback-plan-link" />
        </article>) : <article className="nr-feedback-plan nr-feedback-plan--current">
          <h3 className="nr-feedback-tier">Current plans</h3>
          <p className="nr-feedback-copy">See the Shopify App Store listing for available plans and pricing.</p>
          <StoreLink app={app} className="nr-feedback-plan-link" />
        </article>}
      </div>
    </section>

    <section className="nr-feedback-support">
      <div className="nr-feedback-help">
        <h2 className="nr-feedback-heading">App Support &amp; Resources</h2>
        <p className="nr-feedback-copy">Need help with {app.name}? Send our team your store URL and a short description of the issue.</p>
        <Link to="/contact-us" className="nr-feedback-btn">Contact Our Team <DirectionIcon angle={-45} /></Link>
      </div>
      <div className="nr-feedback-links">
        <a href={app.shopifyUrl} target="_blank" rel="noopener noreferrer" className="nr-feedback-resource">
          <div>Shopify App Store<small className="nr-feedback-caption">Installation, permissions and current pricing</small></div><span className="nr-feedback-arrow"><DirectionIcon angle={-45} /></span>
        </a>
        <a href="https://kaswebtechsolutions.com/privacy-policy-app" className="nr-feedback-resource">
          <div>App privacy policy<small className="nr-feedback-caption">How we handle store and customer data</small></div><span className="nr-feedback-arrow"><DirectionIcon angle={-45} /></span>
        </a>
        <Link to="/about-us" className="nr-feedback-resource">
          <div>About the developer<small className="nr-feedback-caption">Kaswebtech Solutions</small></div><span className="nr-feedback-arrow"><DirectionIcon angle={-45} /></span>
        </Link>
      </div>
    </section>

    <section className="nr-feedback-similar">
      <h2 className="nr-feedback-heading">Explore More <span className="nr-feedback-accent">Shopify Apps</span></h2>
      <div className="nr-feedback-grid">
        {related.map((item) => <Link to={item.path} className="nr-feedback-related" key={item.slug}>
          <img src={item.screenshot} loading="lazy" alt={`${item.name} app preview`} className="nr-feedback-shot" />
          <div className="nr-feedback-row"><img src={item.icon} loading="lazy" alt="" className="nr-feedback-mini" />{item.name}<span className="nr-feedback-out"><DirectionIcon angle={-45} /></span></div>
        </Link>)}
      </div>
    </section>

    <section className="nr-feedback-end">
      <h2 className="nr-feedback-end-title">Ready to try <span className="nr-feedback-accent">{app.name}?</span></h2>
      <StoreLink app={app} className="nr-feedback-btn" />
    </section>

    <dialog ref={preview} id="app-detail-preview" aria-label={`${app.name} screenshot preview`} onClose={() => previewTrigger.current?.focus({ preventScroll: true })} onClick={(event) => { if (event.target === event.currentTarget) preview.current.close() }}>
      <button type="button" onClick={() => preview.current.close()}>Close ×</button>
      <img src={app.screenshot} alt={`${app.name} app interface enlarged`} />
    </dialog>
  </div>
}

export default function AppDetailPage() {
  const { appSlug } = useParams()
  const app = Object.hasOwn(appDetails, appSlug) ? appDetails[appSlug] : null
  if (!app) return <Navigate to="/" replace />
  return <AppDetailContent key={app.slug} app={app} />
}
