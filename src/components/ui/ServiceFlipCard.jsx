import { useEffect, useRef, useState } from 'react'

export default function ServiceFlipCard({ title, description, children }) {
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const [flipped, setFlipped] = useState(false)
  const face = useRef(null)
  const back = useRef(null)
  const hover = useRef(false)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const resize = () => { setMobile(media.matches); setFlipped(false); hover.current = false }
    media.addEventListener('change', resize)
    return () => media.removeEventListener('change', resize)
  }, [])
  const close = (restoreFocus = false) => {
    hover.current = false
    setFlipped(false)
    if (restoreFocus) face.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (flipped && !hover.current) back.current?.focus({ preventScroll: true })
  }, [flipped])
  return <details className="nr-service-tile" open data-flip={mobile ? undefined : flipped ? 'back' : 'front'}
    onPointerEnter={(event) => { if (!mobile && event.pointerType === 'mouse' && !flipped) { hover.current = true; setFlipped(true) } }}
    onPointerLeave={(event) => { if (event.pointerType === 'mouse' && hover.current) close(event.currentTarget.contains(document.activeElement)) }}
    onKeyDown={(event) => { if (!mobile && event.key === 'Escape') { event.preventDefault(); close(true) } }}>
    <summary ref={face} className="nr-service-face" tabIndex={mobile ? -1 : undefined} aria-expanded={mobile || flipped}
      onClick={(event) => { event.preventDefault(); if (!mobile) { hover.current = false; setFlipped(true); if (flipped) back.current?.focus({ preventScroll: true }) } }}>
      {children}
    </summary>
    <div className="nr-service-info" inert={!mobile && !flipped}>
      <div className="nr-service-excerpt">{description}</div>
      <button ref={back} className="nr-service-return" type="button" hidden={mobile} aria-label={`Back to ${title}`} onClick={() => close(true)} />
    </div>
  </details>
}
