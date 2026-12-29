/** Presentation only: Swiper owns movement, snapping, loop, touch and lifecycle. */
export default function ServiceFanEffect({ swiper, on }) {
  function draw() {
    if (swiper.destroyed || !swiper.slides) return
    const screen = document.documentElement.clientWidth
    swiper.slides.forEach((slide) => {
      const card = slide.querySelector('.nr-expertise-card')
      if (!card) return
      const distance = -(slide.progress || 0)
      const pitch = slide.offsetWidth + Number(swiper.params.spaceBetween || 0)
      card.style.transform = `translateY(${distance * distance * Math.min(pitch * 0.054, 24)}px) rotate(${distance * 5.6}deg)`
      card.tabIndex = Math.abs(distance) < 0.5 ? 0 : -1
      slide.setAttribute('aria-hidden', String(Math.abs(distance) >= 0.5))
      slide.style.zIndex = String(50 - Math.round(Math.abs(distance) * 10))
      slide.style.visibility = Math.abs(distance * pitch) < screen / 2 + slide.offsetWidth * 0.8 ? 'visible' : 'hidden'
      if (Math.abs(distance) < 0.5) {
        const icon = card.querySelector('.nr-studio-icon')
        if (icon) swiper.el.parentElement.style.setProperty('--nr-fan-tint', getComputedStyle(icon).backgroundColor)
      }
    })
  }
  function measure() {
    if (swiper.destroyed || !swiper.el) return
    const grid = swiper.el.parentElement
    const screen = document.documentElement.clientWidth
    grid.style.setProperty('--nr-screen', `${screen}px`)
    grid.style.removeProperty('--nr-size')
    const cards = [...swiper.el.querySelectorAll('.nr-expertise-card')]
    const height = Math.max(0, ...cards.map((card) => card.offsetHeight))
    grid.style.setProperty('--nr-size', `${height}px`)
    grid.style.height = `${height + (screen < 660 ? 15 : 34)}px`
    swiper.params.spaceBetween = Math.max(height * 0.056 + 8, Math.min(72, screen * 0.046))
  }
  on('beforeInit', measure)
  on('init', () => {
    draw()
    document.fonts.ready.then(() => {
      if (swiper.destroyed) return
      measure()
      swiper.update()
    })
  })
  on('resize', () => { measure(); swiper.update() })
  on('setTranslate slidesUpdated', draw)
  on('setTransition', (_instance, duration) => {
    swiper.slides.forEach((slide) => {
      const card = slide.querySelector('.nr-expertise-card')
      if (card) card.style.transitionDuration = `${duration}ms`
    })
  })
}
