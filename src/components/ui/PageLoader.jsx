export default function PageLoader() {
  return (
    <div className="kas-loader kas-route-loader" role="status" aria-live="polite" aria-atomic="true">
      <img className="kas-loader__brand" src="/images/kaswebtech-logo.png" alt="Kaswebtech Solutions" width="148" height="62" />
      <span className="kas-loader__status" aria-hidden="true"><i />Getting ready</span>
      <div className="kas-loader__content">
        <div className="kas-loader__mark" aria-hidden="true">
          <span className="kas-loader__corner" /><span className="kas-loader__corner" />
          <span className="kas-loader__corner" /><span className="kas-loader__corner" />
          <div className="kas-loader__word">KAS<span className="kas-loader__fill">KAS</span></div>
          <span className="kas-loader__signature">Webtech Solutions</span>
        </div>
        <div className="kas-loader__progress" aria-hidden="true"><span /></div>
        <p className="kas-loader__caption"><span className="kas-loader__equalizer" aria-hidden="true"><i /><i /><i /></span>Loading your experience</p>
      </div>
      <div className="kas-loader__footer" aria-hidden="true"><span>Design. Develop. Grow.</span><span>Just a moment<span className="kas-loader__ellipsis">...</span></span></div>
    </div>
  )
}
