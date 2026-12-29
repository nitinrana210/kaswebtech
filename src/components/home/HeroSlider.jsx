import { useEffect, useRef, useState } from 'react'
import { A11y, Autoplay, EffectFade } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import media from '../../assets/home-media.json'
import useReducedMotion from '../../hooks/useReducedMotion.js'

const slides = [
  { title: <>Build Your Digital Future<br />with Expert IT Solutions</>, label: 'Build Your Digital Future with Expert IT Solutions', text: 'Kaswebtech Solutions helps startups, growing businesses and established brands transform their ideas into powerful digital experiences.', cta: 'Start Your Project', href: 'https://kaswebtechsolutions.com/contact-us', hue: 0, color: 'var(--color-hero-default)' },
  { title: 'Web Development', label: 'Web Development', text: 'From business websites to dynamic web applications, we build around the way your business works.', cta: 'Explore Our Work', href: '/portfolio', hue: 205, color: 'var(--color-hero-development)' },
  { title: 'Shopify Stores', label: 'Shopify Stores', text: 'From store setup to custom development, we build Shopify experiences that look great, work flawlessly, and turn visitors into loyal customers.', cta: 'Build Your Shopify Store', href: '#shopify', hue: 126, color: 'var(--color-hero-shopify)' },
  { title: 'Web Design & UI/UX', label: 'Web Design & UI/UX', text: 'We combine brand identity, intuitive navigation and responsive layouts to help you connect with your audience.', cta: 'Explore Our Work', href: '/portfolio', hue: 265, color: 'var(--color-hero-design)' },
  { title: 'Digital Marketing', label: 'Digital Marketing', text: 'Reach the right audience through search, social media and digital campaigns.', cta: 'Start Your Project', href: 'https://kaswebtechsolutions.com/contact-us', hue: 330, color: 'var(--color-hero-marketing)' },
]

export default function HeroSlider() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [instance, setInstance] = useState(null)
  const [ctaFocused, setCtaFocused] = useState(false)
  const video = useRef(null)
  const dots = useRef([])
  const slide = slides[active]
  useEffect(() => { setPlaying(!reduced) }, [reduced])
  useEffect(() => {
    if (!instance || instance.destroyed) return
    if (playing) {
      if (!instance.autoplay.running) instance.autoplay.start()
      if (ctaFocused) instance.autoplay.pause()
      else if (instance.autoplay.paused) instance.autoplay.resume()
      video.current?.play().catch(() => {})
    } else {
      instance.autoplay.stop()
      video.current?.pause()
    }
  }, [instance, playing, ctaFocused])
  function changed(swiper) {
    setActive(swiper.realIndex)
    dots.current.forEach((dot) => dot?.style.setProperty('--fill', '0'))
  }
  return <div className="w-embed">
    <section className="nr-labs" aria-label="Kaswebtech Solutions" aria-roledescription="carousel" style={{ background: slide.color }}
      onKeyDown={(event) => {
        if (!['ArrowRight', 'ArrowLeft'].includes(event.key)) return
        event.preventDefault()
        instance?.[event.key === 'ArrowRight' ? 'slideNext' : 'slidePrev']()
      }}>
      <video ref={video} className="nr-film" src={media.video} poster={media.poster} muted playsInline loop preload="metadata" aria-hidden="true" style={{ transform: `scale(${1 + 0.035 * active}) rotate(${active % 2 ? 3 : 0}deg)` }} />
      <div className="nr-tint" style={{ filter: `hue-rotate(${slide.hue}deg)` }} />
      <Swiper className="kas-hero-swiper" modules={[A11y, Autoplay, EffectFade]} effect="fade" fadeEffect={{ crossFade: true }} loop autoHeight
        speed={reduced ? 0 : 660} autoplay={{ delay: 8500, disableOnInteraction: false, enabled: !reduced }}
        a11y={{ containerMessage: 'Kaswebtech introduction', scrollOnFocus: false }} onSwiper={setInstance} onRealIndexChange={changed}
        onAutoplayTimeLeft={(swiper, _time, remaining) => dots.current[swiper.realIndex]?.style.setProperty('--fill', String(1 - remaining))}>
        {slides.map((item, index) => <SwiperSlide key={item.label}>
          <div className="nr-copy" inert={active !== index} aria-live={playing ? 'off' : 'polite'}>
            <h1>{item.title}</h1><p>{item.text}</p>
            <a href={item.href} onMouseEnter={() => setCtaFocused(true)} onMouseLeave={() => setCtaFocused(false)} onFocus={() => setCtaFocused(true)} onBlur={() => setCtaFocused(false)}>{item.cta}</a>
          </div>
        </SwiperSlide>)}
      </Swiper>
      <div className="nr-nav">
        <button type="button" aria-label="Previous slide" onClick={() => instance?.slidePrev()}><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M13 3L6 10 13 17" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
        <div className="nr-dots">{slides.map((item, index) => <button type="button" className="nr-dot" key={item.label} ref={(node) => { dots.current[index] = node }} aria-label={item.label} aria-current={active === index} onClick={() => instance?.slideToLoop(index)}><span /></button>)}</div>
        <button type="button" aria-label="Next slide" onClick={() => instance?.slideNext()}><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3L14 10 7 17" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></button>
      </div>
      <button type="button" className="nr-pause" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="var(--color-white)" d={playing ? 'M4 2h3v14H4zM11 2h3v14h-3z' : 'M4 2L16 9 4 16Z'} /></svg></button>
    </section>
  </div>
}
