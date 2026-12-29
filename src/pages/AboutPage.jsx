import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { useAboutMotion } from '../hooks/referencePages.js'
import '../styles/pages/about-us.css'

export default function AboutPage() {
  const { pageRef, videoRef, playing, setPlaying, hasVideoFrame, setHasVideoFrame, toggleVideo, marqueePaused, setMarqueePaused, reducedMotion } = useAboutMotion()
  return (
    <>
    <div className="kas-ab2" ref={pageRef}>
      <div id="kas-ab2-main">
        <section aria-labelledby="kas-ab2-about-title" className="kas-ab2-hero">
          <img src="/images/portfolio/portfolio-poster-920c7d52.jpg" loading="eager" alt="" className="kas-ab2-hero-media kas-ab2-about-poster" />
          <video ref={videoRef} src="/videos/portfolio-banner-6004a07a.mp4" className={`kas-ab2-hero-media kas-ab2-about-video${hasVideoFrame ? " is-playing" : ""}`} muted loop playsInline preload="metadata" aria-hidden="true" onPlaying={() => { setPlaying(true); setHasVideoFrame(true) }} onPause={() => setPlaying(false)} />
          <div aria-hidden="true" className="kas-ab2-hero-tint">

          </div>
          <div aria-hidden="true" className="kas-ab2-hero-shade">

          </div>
          <div className="kas-ab2-hero-copy kas-ab2-shell">
            <p className="kas-ab2-hero-kicker">
              {"About Kaswebtech Solutions"}
            </p>
            <h1 id="kas-ab2-about-title" className="kas-ab2-title">
              {"Your Trusted Partner "}
              <br />
              {"for Digital Innovation"}
            </h1>
            <p className="kas-ab2-hero-line">
              {"Kaswebtech Solutions is an IT services company based in Mohali, India, helping businesses build and grow their digital presence through website development, Shopify solutions, software development and digital marketing."}
            </p>
          </div>
          <button type="button" className="kas-ab2-motion-control w-button" onClick={toggleVideo} aria-label={playing ? "Pause background animation" : "Play background animation"}>
            {playing ? "Ⅱ" : "▶"}
          </button>
        </section>
        <section id="kas-ab2-who-we-are" aria-labelledby="kas-ab2-intro" className="kas-ab2-about kas-ab2-section kas-ab2-shell">
          <div className="kas-ab2-split kas-ab2-about-panel">
            <div className="kas-ab2-copy">
              <h2 id="kas-ab2-intro" className="kas-ab2-heading">
                {"Who We "}
                <span className="kas-ab2-accent">
                  {"Are"}
                </span>
              </h2>
              <p className="kas-ab2-description">
                {"We combine technology, creativity and business expertise to deliver customized digital solutions. From responsive business websites to scalable eCommerce platforms, our focus is on creating user-friendly solutions that support your business goals."}
              </p>
            </div>
            <figure className="kas-ab2-photo">
              <img src="/images/home/design-dd129f5f.png" loading="eager" sizes="(max-width: 479px) 100vw, (max-width: 767px) 81vw, (max-width: 1439px) 38vw, 552px" alt="Professionals collaborating around a table with laptops" className="kas-ab2-intro-photo" />
            </figure>
          </div>
        </section>
        <section aria-labelledby="kas-ab2-values" className="kas-ab2-section kas-ab2-values kas-ab2-shell">
          <div className="kas-ab2-section-head kas-ab2-values-head">
            <h2 id="kas-ab2-values" className="kas-ab2-values-title">
              {"What Makes Us "}
              <span className="kas-ab2-accent">
                {"Different"}
              </span>
            </h2>
          </div>
          <div className="kas-ab2-values-grid">
            <article className="kas-ab2-tile">
              <img src="/images/about-us/kas-ab2-tile-art-5a7182ace5.svg" loading="eager" alt="" className="kas-ab2-tile-art" />
              <h3 className="kas-ab2-tile-heading">
                {"Customized Solutions"}
              </h3>
              <p className="kas-ab2-tile-line">
                {"Digital solutions tailored to your business requirements."}
              </p>
            </article>
            <article className="kas-ab2-tile kas-ab2-tile-rose">
              <img src="/images/about-us/kas-ab2-tile-art-e0e85d73a3.svg" loading="eager" alt="" className="kas-ab2-tile-art" />
              <h3 className="kas-ab2-tile-heading">
                {"Technical Expertise"}
              </h3>
              <p className="kas-ab2-tile-line">
                {"Modern technologies and development platforms."}
              </p>
            </article>
            <article className="kas-ab2-tile kas-ab2-tile-lilac">
              <img src="/images/about-us/kas-ab2-tile-art-7cf6324e9e.svg" loading="eager" alt="" className="kas-ab2-tile-art" />
              <h3 className="kas-ab2-tile-heading">
                {"Performance Focus"}
              </h3>
              <p className="kas-ab2-tile-line">
                {"Responsive, functional and SEO-conscious websites."}
              </p>
            </article>
            <article className="kas-ab2-tile kas-ab2-tile-peach">
              <img src="/images/about-us/kas-ab2-tile-art-10108f2fba.svg" loading="eager" alt="" className="kas-ab2-tile-art" />
              <h3 className="kas-ab2-tile-heading">
                {"Reliable Support"}
              </h3>
              <p className="kas-ab2-tile-line">
                {"Ongoing technical assistance and improvements."}
              </p>
            </article>
          </div>
        </section>
        <section aria-labelledby="kas-ab2-stack" className="kas-ab2-section kas-ab2-technologies">
          <div className="kas-ab2-shell">
            <div className="kas-ab2-section-head kas-ab2-stack-heading">
              <div>
                <h2 id="kas-ab2-stack" className="kas-ab2-heading">
                  {"Our Technology "}
                  <span className="kas-ab2-accent">
                    {"Expertise"}
                  </span>
                </h2>
                <p className="kas-ab2-description">
                  {"We work with modern technologies and platforms to develop websites, applications and eCommerce solutions."}
                </p>
              </div>
              <button type="button" aria-controls="kas-ab2-technology-rows" className="kas-ab2-stack-control w-button" onClick={() => setMarqueePaused((value) => !value)} aria-pressed={marqueePaused}>
                {marqueePaused ? "Play marquee" : "Pause marquee"}
              </button>
            </div>
            <div id="kas-ab2-technology-rows" className={`kas-ab2-stack-band${reducedMotion ? "" : " kas-ab2-is-moving"}${marqueePaused ? " kas-ab2-is-paused" : ""}`}>
              <div className="kas-ab2-stack-row kas-ab2-stack-row-forward">
                <div className="kas-ab2-stack-track">
                  <ul aria-label="Web, eCommerce and design tools" role="list" className="kas-ab2-stack-group">
                    <li data-technology="WordPress" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/wordpress-9946d4066e.jpg" loading="eager" alt="WordPress" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Webflow" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/webflow-a5b8c02e44.png" loading="eager" alt="Webflow" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Shopify" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-62bff86820.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"Shopify"}
                      </span>
                    </li>
                    <li data-technology="HTML5" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-0fe717edea.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"HTML5"}
                      </span>
                    </li>
                    <li data-technology="CSS3" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-45477e0484.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"CSS3"}
                      </span>
                    </li>
                    <li data-technology="React" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/react-a5c3601343.png" loading="eager" alt="React" className="kas-ab2-stack-logo" />
                    </li>
                  </ul>
                  <ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="WordPress" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/wordpress-9946d4066e.jpg" loading="eager" alt="WordPress" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Webflow" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/webflow-a5b8c02e44.png" loading="eager" alt="Webflow" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Shopify" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-62bff86820.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"Shopify"}
                      </span>
                    </li>
                    <li data-technology="HTML5" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-0fe717edea.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"HTML5"}
                      </span>
                    </li>
                    <li data-technology="CSS3" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-45477e0484.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"CSS3"}
                      </span>
                    </li>
                    <li data-technology="React" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/react-a5c3601343.png" loading="eager" alt="React" className="kas-ab2-stack-logo" />
                    </li>
                  </ul>
<ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="WordPress" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/wordpress-9946d4066e.jpg" loading="eager" alt="WordPress" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Webflow" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/webflow-a5b8c02e44.png" loading="eager" alt="Webflow" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Shopify" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-62bff86820.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"Shopify"}
                      </span>
                    </li>
                    <li data-technology="HTML5" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-0fe717edea.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"HTML5"}
                      </span>
                    </li>
                    <li data-technology="CSS3" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-45477e0484.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"CSS3"}
                      </span>
                    </li>
                    <li data-technology="React" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/react-a5c3601343.png" loading="eager" alt="React" className="kas-ab2-stack-logo" />
                    </li>
                  </ul>
<ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="WordPress" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/wordpress-9946d4066e.jpg" loading="eager" alt="WordPress" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Webflow" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/webflow-a5b8c02e44.png" loading="eager" alt="Webflow" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Shopify" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-62bff86820.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"Shopify"}
                      </span>
                    </li>
                    <li data-technology="HTML5" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-0fe717edea.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"HTML5"}
                      </span>
                    </li>
                    <li data-technology="CSS3" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/kas-ab2-stack-icon-45477e0484.png" loading="eager" alt="" className="kas-ab2-stack-icon" />
                      <span>
                        {"CSS3"}
                      </span>
                    </li>
                    <li data-technology="React" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/react-a5c3601343.png" loading="eager" alt="React" className="kas-ab2-stack-logo" />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="kas-ab2-stack-row kas-ab2-stack-row-reverse">
                <div className="kas-ab2-stack-track">
                  <ul aria-label="Development and automation tools" role="list" className="kas-ab2-stack-group">
                    <li data-technology="Node.js" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/node-js-0ea2673474.jpg" loading="eager" alt="Node.js" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="PHP" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/php-66f7d05c04.jpg" loading="eager" alt="PHP" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Laravel" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/laravel-b7862750ad.png" loading="eager" alt="Laravel" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="MySQL" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/mysql-611eaf10ed.jpg" loading="eager" alt="MySQL" className="kas-ab2-stack-logo" />
                    </li>
                    <li className="abx-js">
                      {"JavaScript"}
                    </li>
                  </ul>
                  <ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="Node.js" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/node-js-0ea2673474.jpg" loading="eager" alt="Node.js" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="PHP" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/php-66f7d05c04.jpg" loading="eager" alt="PHP" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Laravel" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/laravel-b7862750ad.png" loading="eager" alt="Laravel" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="MySQL" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/mysql-611eaf10ed.jpg" loading="eager" alt="MySQL" className="kas-ab2-stack-logo" />
                    </li>
                    <li className="abx-js">
                      {"JavaScript"}
                    </li>
                  </ul>
<ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="Node.js" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/node-js-0ea2673474.jpg" loading="eager" alt="Node.js" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="PHP" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/php-66f7d05c04.jpg" loading="eager" alt="PHP" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Laravel" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/laravel-b7862750ad.png" loading="eager" alt="Laravel" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="MySQL" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/mysql-611eaf10ed.jpg" loading="eager" alt="MySQL" className="kas-ab2-stack-logo" />
                    </li>
                    <li className="abx-js">
                      {"JavaScript"}
                    </li>
                  </ul>
<ul aria-hidden="true" inert={true} role="list" className="kas-ab2-stack-group kas-ab2-stack-copy">
                    <li data-technology="Node.js" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/node-js-0ea2673474.jpg" loading="eager" alt="Node.js" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="PHP" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/php-66f7d05c04.jpg" loading="eager" alt="PHP" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="Laravel" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/laravel-b7862750ad.png" loading="eager" alt="Laravel" className="kas-ab2-stack-logo" />
                    </li>
                    <li data-technology="MySQL" className="kas-ab2-stack-chip">
                      <img src="/images/about-us/mysql-611eaf10ed.jpg" loading="eager" alt="MySQL" className="kas-ab2-stack-logo" />
                    </li>
                    <li className="abx-js">
                      {"JavaScript"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section aria-labelledby="kas-ab2-approach" className="kas-ab2-section kas-ab2-shell">
          <div className="nr-work-panel">
            <div className="nr-work-intro">
              <h2 id="kas-ab2-approach" className="kas-ab2-heading nr-heading-centr">
                {"How We "}
                <span className="kas-ab2-accent">
                  {"Work"}
                </span>
              </h2>
              <p className="kas-ab2-description nr-text-center">
                {"We follow a structured development process to turn your ideas into reliable digital solutions. From understanding your requirements to launch and ongoing support, every step focuses on quality, functionality and business goals."}
              </p>
            </div>
            <div className="kas-ab2-copy">
              <dl className="nr-work-grid kas-ab2-process">
                <div className="nr-work-card">
                  <dt className="kas-ab2-process-title">
                    <span aria-hidden="true" className="nr-work-icon">
                      <svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
                        <rect width="52" height="52" rx="16" fill="var(--color-aboutpage-surface)">

                        </rect>
                        <path transform="translate(14 14)" fill="none" stroke="var(--color-aboutpage-surface-2)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M7 10l2 2 4-4">

                        </path>
                      </svg>
                    </span>
                    {"01. Understand"}
                  </dt>
                  <dd className="kas-ab2-process-description">
                    {"Identify your business goals and project requirements."}
                  </dd>
                </div>
                <div className="nr-work-card">
                  <dt className="kas-ab2-process-title">
                    <span aria-hidden="true" className="nr-work-icon">
                      <svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
                        <rect width="52" height="52" rx="16" fill="var(--color-aboutpage-surface-3)">

                        </rect>
                        <path transform="translate(14 14)" fill="none" stroke="var(--color-aboutpage-surface-4)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M9 4H5v17h14V4h-4M9 2h6v5H9zM9 11h6M9 15h4">

                        </path>
                      </svg>
                    </span>
                    {"02. Plan"}
                  </dt>
                  <dd className="kas-ab2-process-description">
                    {"Select the right technology and development approach."}
                  </dd>
                </div>
                <div className="nr-work-card">
                  <dt className="kas-ab2-process-title">
                    <span aria-hidden="true" className="nr-work-icon">
                      <svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
                        <rect width="52" height="52" rx="16" fill="var(--color-learn-sky-surface)">

                        </rect>
                        <path transform="translate(14 14)" fill="none" stroke="var(--color-aboutpage-surface-5)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16">

                        </path>
                      </svg>
                    </span>
                    {"03. Develop"}
                  </dt>
                  <dd className="kas-ab2-process-description">
                    {"Design and build your customized digital solution."}
                  </dd>
                </div>
                <div className="nr-work-card">
                  <dt className="kas-ab2-process-title kas-ab2-process-title">
                    <span aria-hidden="true" className="nr-work-icon">
                      <svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
                        <rect width="52" height="52" rx="16" fill="var(--color-aboutpage-surface-6)">

                        </rect>
                        <path transform="translate(14 14)" fill="none" stroke="var(--color-aboutpage-surface-7)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M8 14C10 7 15 3 21 3c0 6-4 11-11 13zM10 9H6l-3 4 5 1M15 14v4l-4 3-1-5M6 17l-3 4M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0">

                        </path>
                      </svg>
                    </span>
                    {"04. Test & Launch"}
                  </dt>
                  <dd className="kas-ab2-process-description kas-ab2-process-description">
                    {"Check functionality, responsiveness and performance before deployment."}
                  </dd>
                </div>
                <div className="nr-work-card">
                  <dt className="kas-ab2-process-title kas-ab2-process-title">
                    <span aria-hidden="true" className="nr-work-icon">
                      <svg width="52" height="52" viewBox="0 0 52 52" xmlns="http://www.w3.org/2000/svg">
                        <rect width="52" height="52" rx="16" fill="var(--color-surface-lavender)">

                        </rect>
                        <path transform="translate(14 14)" fill="none" stroke="var(--color-aboutpage-surface-8)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" d="M3 14v-3a9 9 0 0 1 18 0v6q0 4-5 4h-4M3 11h4v6H3zM17 11h4v6h-4z">

                        </path>
                      </svg>
                    </span>
                    {"05. Support"}
                  </dt>
                  <dd className="kas-ab2-process-description kas-ab2-process-description">
                    {"Provide ongoing maintenance and technical assistance as agreed."}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
        <section className="abx-section">
          <h2 className="kas-ab2-heading nr-heading-centr">
            {"Our Core "}
            <span className="kas-ab2-accent">
              {"Expertise"}
            </span>
          </h2>
          <p className="paragraph-45">
            {"We provide end-to-end digital solutions to help businesses build, grow, and scale online. Our core expertise spans web development, Shopify and eCommerce development, UI/UX design, and custom software development. We also deliver SEO and digital marketing strategies alongside business automation solutions to improve efficiency, strengthen digital presence, and support sustainable business growth."}
          </p>
          <ul role="list" className="abx-list">
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-9)">

                  </rect>
                  <path transform="translate(12 12)" d="M2 4h20v16H2zM2 8h20M9 11l-3 3 3 3m6-6 3 3-3 3" stroke="var(--color-aboutpage-surface-10)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"Web Development"}
            </li>
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-11)">

                  </rect>
                  <path transform="translate(12 12)" d="M4 7h16l1 14H3zM8 10V6a4 4 0 0 1 8 0v4M9 15l2 2 4-4" stroke="var(--color-aboutpage-surface-12)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"Shopify & eCommerce Development"}
            </li>
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-13)">

                  </rect>
                  <path transform="translate(12 12)" d="M3 3h18v9M3 3v18h9M3 8h18M8 8v13M12 12l10 4-4 2-2 4z" stroke="var(--color-aboutpage-surface-14)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"UI/UX Design"}
            </li>
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-15)">

                  </rect>
                  <path transform="translate(12 12)" d="M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" stroke="var(--color-aboutpage-surface-16)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"Software Development"}
            </li>
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-17)">

                  </rect>
                  <path transform="translate(12 12)" d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M6 12l3-3 2 2 3-4" stroke="var(--color-aboutpage-surface-18)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"SEO & Digital Marketing"}
            </li>
            <li className="abx-skill">
              <span aria-hidden="true" className="nr-expertise-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">
                  <rect width="48" height="48" rx="14" fill="var(--color-aboutpage-surface-19)">

                  </rect>
                  <path transform="translate(12 12)" d="M2 3h7v6H2zM15 15h7v6h-7zM12 6h7v6m-3-3 3 3 3-3M12 18H5v-6m-3 3 3-3 3 3" stroke="var(--color-aboutpage-surface-20)" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">

                  </path>
                </svg>
              </span>
              {"Business Automation"}
            </li>
          </ul>
        </section>
        <section className="abx-section">
          <div className="kas-ab2-split kas-ab2-about-panel">
            <div className="kas-ab2-copy">
              <h2 className="kas-ab2-eyebrow">
                {"OUR PORTFOLIO"}
              </h2>
              <h2 className="kas-ab2-heading">
                {"Turning Business Requirements into "}
                <span className="kas-ab2-accent">
                  {"Digital Experiences"}
                </span>
              </h2>
              <p className="kas-ab2-description">
                {"Our portfolio reflects our approach to website development, eCommerce solutions, digital design and customized technology projects."}
              </p>
              <p className="kas-ab2-description">
                {"Every project has its own requirements, challenges and objectives. We focus on understanding those needs and developing solutions that combine functionality, visual consistency and usability."}
              </p>
              <p className="kas-ab2-description">
                {"Explore our completed work to discover different website designs, Shopify stores, eCommerce experiences and digital solutions developed by our team."}
              </p>
            </div>
            <div className="kas-ab2-work-preview">
              <figure className="kas-ab2-work-shot kas-ab2-work-shot-main">
                <img src="/images/home/coluri-b25f3357.png" loading="eager" sizes="(max-width: 479px) 100vw, (max-width: 767px) 65vw, (max-width: 991px) 309px, (max-width: 1439px) 31vw, (max-width: 1919px) 30vw, 482px" alt="Coluri jewellery storefront project" className="kas-ab2-project-image" />
              </figure>
              <figure className="kas-ab2-work-shot kas-ab2-work-shot-secondary">
                <img src="/images/home/brandfy-a1aa93b3.png" loading="eager" sizes="(max-width: 479px) 100vw, (max-width: 767px) 44vw, (max-width: 991px) 209px, (max-width: 1919px) 21vw, 327px" alt="Brandfy website project" className="kas-ab2-project-image" />
              </figure>
              <Link to="/portfolio" className="kas-ab2-work-link">
                {"Explore Our Portfolio"}
              </Link>
            </div>
          </div>
        </section>
        <section className="nr-leadership">
          <div className="nr-leadership-panel">
            <div className="nr-leadership-profile">
              <img src="/images/about-us/mr-sourav-puri-c3fabf2ae8.jpg" loading="eager" alt="Mr. Sourav Puri" className="nr-leadership-portrait" />
              <h3 className="nr-leadership-name">
                {"Mr. Sourav Puri"}
              </h3>
              <p className="nr-leadership-role">
                {"CEO | Kaswebtech Solutions"}
              </p>
              <a rel="noopener noreferrer" href="https://www.upwork.com/freelancers/~011d9e3f83839104dd" className="nr-leadership-link">
                {"View Upwork Profile "}
                <DirectionIcon angle={-45} />
              </a>
            </div>
            <div className="nr-leadership-story">
              <h2 className="nr-leadership-title">
                {"Leadership That Inspires "}
                <span className="nr-leadership-accent">
                  {"Innovation & Growth"}
                </span>
              </h2>
              <p className="nr-leadership-copy">
                {"Mr. Sourav Puri is the CEO of KasWebtech Solutions, leading the company’s vision, strategic direction, and business growth. With a strong passion for technology and innovation, he focuses on delivering quality-driven digital solutions that help businesses succeed."}
              </p>
              <p className="nr-leadership-copy">
                {"His leadership emphasizes client satisfaction, strong business relationships, and continuous improvement. He believes in combining creativity, strategic thinking, and technology to create meaningful results. Committed to excellence and sustainable growth, he inspires his team to embrace new opportunities, overcome challenges, and deliver exceptional value to clients worldwide."}
              </p>
            </div>
          </div>
        </section>
        <section aria-labelledby="kas-ab2-contact" className="kas-ab2-contact-section kas-ab2-shell">
          <div className="kas-ab2-contact">
            <div>
              <h2 id="kas-ab2-contact" className="kas-ab2-contact-title">
                {"Let's Build Something "}
                <span className="kas-ab2-accent">
                  {"Great Together"}
                </span>
              </h2>
              <p className="kas-ab2-contact-line">
                {"Looking for a reliable IT company in Mohali for your next digital project? Kaswebtech Solutions is ready to help you turn your ideas into effective digital solutions."}
              </p>
            </div>
            <div className="abx-actions">
              <Link className="kas-ab2-button" to="/contact-us">
                {"Start Your Project"}
              </Link>
              <Link className="abx-team" to="/contact-us">
                {"Contact Our Team"}
              </Link>
            </div>
          </div>
        </section>
      </div>
      <div className="w-embed w-script">

      </div>
    </div>
    </>
  )
}
