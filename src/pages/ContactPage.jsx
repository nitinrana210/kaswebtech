import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { useState, useRef } from 'react'
import { useOnlineStatus } from '../hooks/referencePages.js'
import '../styles/pages/contact-us.css'

export default function ContactPage() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const submitting = useRef(false)

  const submitEnquiry = async (event) => {
    event.preventDefault()
    if (submitting.current) return

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.set(
      'access_key',
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    )
    formData.set('subject', 'New Contact Form Enquiry - Kaswebtech Solutions')
    formData.set('from_name', 'Kaswebtech Solutions Website')

    submitting.current = true
    setLoading(true)
    setSuccess(false)
    setError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      const result = await response.json()
      if (response.ok && result.success) {
        form.reset()
        setSuccess(true)
      } else {
        setError(result.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Unable to submit. Please check your connection and try again.')
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }
  const online = useOnlineStatus()
  return (
    <>
    <div className="k3-main">
      <section className="k3-banner">
        <div className="k3-copy">
          <div className="k3-tag">
            {"CONTACT US"}
          </div>
          <h1 className="k3-title">
            {"Let's Discuss "}
            <span className="k3-accent">
              {"Your Next Project"}
            </span>
          </h1>
          <p className="k3-text">
            {"Have a project in mind or need help with your digital requirements? Contact Kaswebtech Solutions for website development, Shopify solutions, software development and digital marketing services."}
          </p>
        </div>
        <svg viewBox="0 0 500 340" aria-hidden="true" className="k3-art k3-art">
          <defs>
            <lineargradient id="fold" x2=".3" y2="1">
              <stop stopColor="var(--color-contactpage-surface)">

              </stop>
              <stop offset="1" stopColor="var(--color-contactpage-surface-2)">

              </stop>
            </lineargradient>
            <lineargradient id="front" x2=".7" y2="1">
              <stop stopColor="var(--color-contactpage-surface-3)">

              </stop>
              <stop offset="1" stopColor="var(--color-contactpage-surface-4)">

              </stop>
            </lineargradient>
            <lineargradient id="wing" x2=".6" y2="1">
              <stop stopColor="var(--color-contactpage-surface-5)">

              </stop>
              <stop offset="1" stopColor="var(--color-contactpage-surface-6)">

              </stop>
            </lineargradient>
            <filter id="lift" x="-50%" y="-50%" width="200%" height="220%">
              <fedropshadow dx="1" dy="13" stdDeviation="11" floodColor="#462599" floodOpacity=".22">

              </fedropshadow>
            </filter>
          </defs>
          <circle cx="260" cy="176" r="143" fill="var(--color-white)" opacity=".37">

          </circle>
          <path d="M4 248C92 344 129 168 58 193S135 326 267 126" stroke="var(--color-contactpage-surface-7)" strokeWidth="3" fill="none" strokeDasharray="5 9" strokeLinecap="round">

          </path>
          <g transform="rotate(-10 218 215)">
            <path d="M107 167L207 87Q218 78 229 87L329 167V285H107Z" fill="var(--color-contactpage-surface-8)">

            </path>
            <rect x="126" y="119" width="184" height="148" rx="12" fill="var(--color-white)">

            </rect>
            <path d="M153 147H218M153 164H274M153 181H250" stroke="var(--color-contactpage-surface-9)" strokeWidth="8" strokeLinecap="round">

            </path>
            <path d="M107 166L218 233 329 166V277Q329 292 314 292H122Q107 292 107 277Z" fill="var(--color-contactpage-surface-10)">

            </path>
            <path d="M110 287L206 217Q218 209 230 217L326 287Q323 292 312 292H122Q114 292 110 287" fill="var(--color-contactpage-surface-11)">

            </path>
          </g>
          <g>
            <path d="M236 78L458 37 350 197 320 119Z" fill="var(--color-accent)">

            </path>
            <path d="M320 119L458 37 299 168Z" fill="var(--color-contactpage-surface-12)">

            </path>
            <path d="M299 168L294 106 458 37Z" fill="var(--color-contactpage-surface-13)">

            </path>
            <path d="M236 78L458 37 294 106Z" fill="var(--color-contactpage-surface-14)">

            </path>
          </g>
          <path fill="var(--color-accent)" d="M99 55Q102 79 124 81Q102 84 99 107Q96 84 74 81Q96 79 99 55">

          </path>
          <path fill="var(--color-white)" d="M402 209Q405 238 433 240Q405 243 402 272Q399 243 371 240Q399 238 402 209">

          </path>
        </svg>
      </section>
      <div className="k3-grid">
        <div className="k3-info">
          <div className="k3-tag">
            {"CONTACT DETAILS"}
          </div>
          <h2 className="k3-heading">
            {"Get in "}
            <span className="k3-orange">
              {"touch"}
            </span>
          </h2>
          <p className="k3-text">
            {"We’re always happy to hear from you. Reach out to the Kaswebtech Solutions team by phone or email to discuss your project requirements, ask questions or explore our services."}
          </p>
          <div className="k3-contact-strip">
            <a href="tel:+917973001728" className="k3-row w-inline-block">
              <div className="k3-icon0">
                {"☎"}
              </div>
              <div className="k3-detail">
                <div className="k3-key">
                  {"Call us"}
                </div>
                <div className="k3-value">
                  {"+91 797 300 1728"}
                </div>
              </div>
            </a>
            <div className="k3-row">
              <div className="k3-icon1">
                {"✉"}
              </div>
              <div className="k3-detail">
                <div className="k3-key">
                  {"Email us"}
                </div>
                <a href="mailto:hr@kaswebtechsolutions.com" className="k3-value nr-contact-email-link">
                  {"hr@kaswebtechsolutions.com"}
                </a>
                <a href="mailto:info@kaswebtechsolutions.com" className="k3-value nr-contact-email-link">
                  {"info@kaswebtechsolutions.com"}
                </a>
              </div>
            </div>
            <a href="https://www.google.com/maps/search/?api=1&query=D151+First+Floor+Phase+8+Industrial+Area+Mohali+160071" className="k3-row w-inline-block">
              <div className="nr-contact-location-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink-heading)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10C20 15.2 12 22 12 22S4 15.2 4 10a8 8 0 1 1 16 0Z">

                  </path>
                  <circle cx="12" cy="10" r="2.75">

                  </circle>
                </svg>
              </div>
              <div className="k3-detail">
                <div className="k3-key">
                  {"Visit our office"}
                </div>
                <div className="k3-value">
                  {"D151, First Floor, Phase-8, Industrial Area, Sahibzada Ajit Singh Nagar, Punjab 160071, India"}
                </div>
                <div className="k3-dir">
                  {"Get directions"}
                </div>
              </div>
            </a>
          </div>
          <div className="k3-ready">
            <h3 className="k3-ready-title">
              {"Ready to Get Started?"}
            </h3>
            <p className="k3-ready-copy">
              {"Tell us about your requirements, and our team will get in touch with you."}
            </p>
          </div>
        </div>
        <div className="k3-panel">
          <h2 className="k3-sub">
            {"Send us a message"}
          </h2>
          <div className="k3-form">
            <form id="wf-form-Contact-Form" name="wf-form-Contact-Form" data-name="Contact Form" method="post" onSubmit={submitEnquiry} onInput={() => { setSuccess(false); setError('') }}>
              <label htmlFor="k3-full-name" className="k3-label">
                {"Full Name *"}
              </label>
              <input className="k3-input w-input" autoComplete="name" maxLength="256" name="name" data-name="Full Name" placeholder="Full Name" type="text" id="k3-full-name" required={true} />
              <div className="k3-pair">
                <div className="k3-field">
                  <label htmlFor="Email-Address" className="k3-label">
                    {"Email Address *"}
                  </label>
                  <input className="k3-input w-input" maxLength="256" name="email" data-name="Email Address" placeholder="email@gmail.com" type="email" id="Email-Address" required={true} />
                </div>
                <div className="k3-field">
                  <label htmlFor="Phone-Number" className="k3-label">
                    {"Phone Number"}
                  </label>
                  <input className="k3-input w-input" maxLength="256" name="phone" data-name="Phone Number" placeholder="Phone" type="tel" id="Phone-Number" />
                </div>
              </div>
              <div className="k3-label">
                {"Service Interested In"}
              </div>
              <select id="Service-Interested-In" name="service" data-name="Service Interested In" className="k3-input w-select">
                <option value="">
                  {"Select a service"}
                </option>
                <option value="Website Development">
                  {"Website Development"}
                </option>
                <option value="Shopify Development">
                  {"Shopify Development"}
                </option>
                <option value="UI/UX Design">
                  {"UI/UX Design"}
                </option>
                <option value="Software Development">
                  {"Software Development"}
                </option>
                <option value="SEO & Digital Marketing">
                  {"SEO & Digital Marketing"}
                </option>
                <option value="Business Automation">
                  {"Business Automation"}
                </option>
                <option value="Industrial Training">
                  {"Industrial Training"}
                </option>
                <option value="Other">
                  {"Other"}
                </option>
              </select>
              <label htmlFor="Your-Message" className="k3-label">
                {"Your Message *"}
              </label>
              <textarea id="Your-Message" name="message" maxLength="5000" data-name="Your Message" placeholder="" required={true} className="k3-message w-input">

              </textarea>
              <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
              <input type="submit" className="k3-send w-button" value={loading ? "Please wait..." : "Submit"} disabled={loading} />
            </form>
            {success && (
              <div className="k3-form-feedback k3-form-feedback--success" role="status" aria-atomic="true">
                <svg className="k3-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 3 3 5-6" />
                </svg>
                <p>Thank you! Your submission has been received!</p>
              </div>
            )}
            {error && (
              <div className="k3-form-feedback k3-form-feedback--error" role="alert" aria-atomic="true">
                <svg className="k3-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v6m0 4h.01" />
                </svg>
                <p>{error}</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="k3-office-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.201483000077!2d76.707769!3d30.712735700000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fefeb4af26e95%3A0x2fa7bad7f4218a23!2sKasWebtech%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1797508304874!5m2!1sen!2sin" width="100%" height="450" title="Kaswebtech Solutions office location" loading="eager" allowFullScreen={true} referrerPolicy="strict-origin-when-cross-origin" className="k3-map-frame" hidden={!online}>

        </iframe>
        <div id="offline-office" style={{"textAlign": "center", "color": "var(--color-filter-text)", "padding": "40px 20px", "font": "16px/1.6 Helvetica,Arial,sans-serif"}} hidden={online}>
          <strong>
            {"Kaswebtech Solutions"}
          </strong>
          <br />
          {"D151, First Floor, Phase 8, Industrial Area, Mohali, Punjab 160071"}
          <br />
          <a style={{"color": "var(--color-industrialtrainingspage-text-2)", "textDecoration": "underline"}} href="https://www.google.com/maps/search/?api=1&query=D151+First+Floor+Phase+8+Industrial+Area+Mohali+160071">
            {"Open in Google Maps"}
          </a>
          <br />
          <small>
            {"Connect to the internet to view the map."}
          </small>
        </div>
      </div>
    </div>
    </>
  )
}
