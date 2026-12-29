import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useReducedMotion from './useReducedMotion.js'

// These reference forms compose an email in the visitor's email application.
export function useEnquiryForm(subject) {
  const [draft, setDraft] = useState('')
  const clearDraft = () => setDraft('')
  const submitEnquiry = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const lines = [...form.elements].filter((field) => field.name && field.type !== 'submit').map((field) => {
      const label = field.labels?.[0]?.textContent.trim().replace(/\s*\*$/, '') || field.dataset.name || field.name
      const value = field.tagName === 'SELECT' ? field.selectedOptions[0]?.textContent : field.value.trim()
      return `${label}: ${value || '—'}`
    })
    const body = lines.join('\r\n')
    setDraft(body)
    window.location.href = `mailto:info@kaswebtechsolutions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  return { draft, submitEnquiry, clearDraft }
}

export function useAboutMotion() {
  const pageRef = useRef(null)
  const videoRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [hasVideoFrame, setHasVideoFrame] = useState(false)
  const [marqueePaused, setMarqueePaused] = useState(false)
  useEffect(() => {
    const video = videoRef.current
    if (reducedMotion) video?.pause()
    else video?.play().catch(() => setPlaying(false))
  }, [reducedMotion])
  useLayoutEffect(() => {
    const tracks = [...pageRef.current.querySelectorAll('.kas-ab2-stack-track')]
    const measure = () => tracks.forEach((track) => {
      const first = track.firstElementChild
      const second = first?.nextElementSibling
      if (!second) return
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
      if (step > 0) track.style.setProperty('--nr-stack-shift', `${-step}px`)
    })
    const observer = new ResizeObserver(measure)
    tracks.forEach((track) => observer.observe(track))
    document.fonts.ready.then(measure)
    return () => observer.disconnect()
  }, [])
  const toggleVideo = () => {
    const video = videoRef.current
    if (video.paused) video.play().catch(() => setPlaying(false))
    else video.pause()
  }
  return { pageRef, videoRef, playing, setPlaying, hasVideoFrame, setHasVideoFrame, toggleVideo, marqueePaused, setMarqueePaused, reducedMotion }
}

export function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const update = () => setOnline(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update) }
  }, [])
  return online
}
