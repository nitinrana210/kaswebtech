import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [unavailable, setUnavailable] = useState(false)
  function showError(field) {
    setError(field.validity.valueMissing ? 'Enter your email address to subscribe.' : 'Enter a valid email address, like name@example.com.')
  }
  return <section id="home-newsletter" aria-labelledby="kas-newsletter-heading" className="kas-newsletter">
    <div className="kas-newsletter__panel">
      <div>
        <p className="kas-newsletter__eyebrow"><span aria-hidden="true" className="kas-newsletter-dot" />STAY CONNECTED</p>
        <h2 id="kas-newsletter-heading" className="kas-newsletter__title">Get the Latest from <span className="kas-newsletter-brand">Kaswebtech Solutions</span></h2>
        <p className="kas-newsletter__copy">Stay informed about the latest technology trends, web development insights, Shopify updates, digital marketing strategies and company news.</p>
      </div>
      <div className="kas-newsletter__form">
        <div className="kas-newsletter__form w-form">
          <form className="kas-newsletter__controls" onSubmit={(event) => { event.preventDefault(); setUnavailable(true) }}>
            <label htmlFor="kas-newsletter-email" className="kas-newsletter__label">Email address</label>
            <input className="kas-newsletter__email w-input" autoComplete="email" maxLength={256} name="Email" aria-describedby="kas-newsletter-email-error" aria-invalid={error ? true : undefined} aria-label="Email address" placeholder="Enter your email address" type="email" id="kas-newsletter-email" required value={email}
              onInvalid={(event) => { event.preventDefault(); showError(event.currentTarget); event.currentTarget.focus() }}
              onChange={(event) => { setEmail(event.target.value); setUnavailable(false); if (event.target.validity.valid) setError(''); else if (error) showError(event.target) }} />
            <input type="submit" className="kas-newsletter__submit w-button" value="Subscribe Now ↗" />
          </form>
          <p id="kas-newsletter-email-error" role="alert" className="kas-newsletter-validation" style={{ display: error ? 'block' : 'none' }}>{error}</p>
          {unavailable && <div className="kas-newsletter-error w-form-fail" role="status" style={{ display: 'block' }}>Online signup is currently unavailable. Please email <a href="mailto:info@kaswebtechsolutions.com">info@kaswebtechsolutions.com</a> to subscribe.</div>}
        </div>
      </div>
    </div>
  </section>
}
