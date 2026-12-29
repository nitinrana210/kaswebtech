import { Children, useRef, useState } from 'react'
import { A11y } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import ServiceFanEffect from './serviceFanEffect.js'

export default function ServiceCarousel({ children }) {
  const cards = Children.toArray(children)
  // Extra loop runway keeps the same eight-card cycle reliable on wide screens.
  const loopCards = [...cards, ...cards]
  const instance = useRef(null)
  const focusAfterChange = useRef(false)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  function change(direction) { instance.current?.[direction === 1 ? 'slideNext' : 'slidePrev']() }
  return <>
    <div className="nr-expertise-grid" role="region" aria-label="IT services" aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
        event.preventDefault()
        const swiper = instance.current
        if (!swiper) return
        focusAfterChange.current = true
        if (event.key === 'Home' || event.key === 'End') swiper.slideToLoop(event.key === 'Home' ? 0 : cards.length - 1)
        else change(event.key === 'ArrowRight' ? 1 : -1)
      }}>
      <Swiper className="kas-service-swiper" modules={[A11y, ServiceFanEffect]} slidesPerView="auto" centeredSlides loop watchSlidesProgress
        speed={reduced ? 0 : 510} grabCursor resizeObserver={false} a11y={{ containerMessage: 'IT services', scrollOnFocus: false, slideLabelMessage: '' }}
        onSwiper={(swiper) => { instance.current = swiper }}
        onRealIndexChange={(swiper) => setActive(swiper.realIndex % cards.length)}
        onSlideChangeTransitionEnd={(swiper) => {
          if (!focusAfterChange.current) return
          focusAfterChange.current = false
          swiper.slides[swiper.activeIndex]?.querySelector('a')?.focus({ preventScroll: true })
        }}
        onBeforeDestroy={(swiper) => { if (instance.current === swiper) instance.current = null }}>
        {loopCards.map((card, index) => <SwiperSlide className="kas-service-slide" key={`${card.key}-${index}`} aria-label={`${index % cards.length + 1} / ${cards.length}`}>{card}</SwiperSlide>)}
      </Swiper>
    </div>
    <div className="nr-fan-controls">
      <button type="button" aria-label="Previous service" onClick={() => change(-1)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg></button>
      <span aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}</span>
      <button type="button" aria-label="Next service" onClick={() => change(1)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg></button>
    </div>
  </>
}
