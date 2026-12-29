import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { Swiper } from 'swiper/react'
import { A11y, Keyboard } from 'swiper/modules'
import useReducedMotion from '../../hooks/useReducedMotion.js'

const CarouselContext = createContext(null)

export function CarouselProvider({ children }) {
  const instances = useRef(new Map())
  const [positions, setPositions] = useState({})
  const update = useCallback((id, swiper) => {
    if (swiper.destroyed) return
    instances.current.set(id, swiper)
    const next = { index: swiper.snapIndex, count: swiper.snapGrid.length }
    setPositions((current) => current[id]?.index === next.index && current[id]?.count === next.count ? current : { ...current, [id]: next })
  }, [])
  const moveCarousel = (id, direction) => {
    const swiper = instances.current.get(id)
    if (!swiper || swiper.destroyed) return
    if (typeof direction === 'number') swiper.slideTo(direction)
    else if (direction === 'next') swiper.isEnd ? swiper.slideTo(0) : swiper.slideNext()
    else swiper.isBeginning ? swiper.slideTo(swiper.slides.length - 1) : swiper.slidePrev()
  }
  return <CarouselContext.Provider value={{ update, positions, moveCarousel }}>{children}</CarouselContext.Provider>
}

export function useReferenceCarousels() {
  return useContext(CarouselContext)
}

export function ReferenceCarousel({ id, variant, className, children }) {
  const { update } = useReferenceCarousels()
  const reduced = useReducedMotion()
  return <Swiper className={`${className} reference-carousel reference-carousel--${variant}`} modules={[A11y, Keyboard]} slidesPerView="auto" spaceBetween={variant === 'social' ? 16 : variant === 'apps' ? 18 : 20} speed={reduced ? 0 : 400} keyboard={{ enabled: true, onlyInViewport: true }} grabCursor watchOverflow onSwiper={(swiper) => update(id, swiper)} onSlideChange={(swiper) => update(id, swiper)} onResize={(swiper) => update(id, swiper)} onSnapGridLengthChange={(swiper) => update(id, swiper)}>
    {children}
  </Swiper>
}

export function CarouselPagination({ id, variant }) {
  const { positions, moveCarousel } = useReferenceCarousels()
  const { index = 0, count = 1 } = positions[id] || {}
  return <div className={variant === 'social' ? 'nr-social-pagination' : 'nr-course-count'} role="group" aria-label="Slide navigation">
    {Array.from({ length: count }, (_, slide) => <button type="button" className={variant === 'social' ? `nr-social-dot${slide === index ? ' nr-social-active' : ''}` : 'nr-training-dot'} key={slide} aria-label={`Go to slide ${slide + 1} of ${count}`} aria-current={slide === index ? 'true' : undefined} onClick={() => moveCarousel(id, slide)} />)}
  </div>
}
