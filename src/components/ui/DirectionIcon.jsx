export default function DirectionIcon({ angle = 0 }) {
  return <svg className="kas-direction-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M3 12H21M13 4L21 12L13 20" transform={`rotate(${angle} 12 12)`} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
}
