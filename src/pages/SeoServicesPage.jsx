import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import ServiceFlipCard from '../components/ui/ServiceFlipCard.jsx'
import { seoServicesFaqs } from '../data/seoServicesFaqs.js'
import '../styles/pages/seo-services.css'

export default function SeoServicesPage() {
  return <>
    <div className="nr-digital-sunrise">
      <section className="nr-digital-hero">
        <div className="nr-digital-column">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"SEO Services"}
          </div>
          <h1 className="nr-seo-headline">
            {"SEO Company in "}
            <span className="nr-digital-accent">
              {"Mohali & Chandigarh"}
            </span>
          </h1>
          <h3 className="nr-seo-subheading">
            {"Improve Your Google Rankings, Organic Traffic and Online Visibility"}
          </h3>
          <p className="nr-digital-copy">
            {"Looking for an SEO company in Mohali or Chandigarh? Kaswebtech Solutions helps businesses improve search visibility, attract relevant organic traffic and generate more enquiries through keyword research, technical SEO, content optimization, local SEO and performance improvements. Our SEO strategies are tailored to your website, industry and business goals."}
          </p>
          <div className="nr-digital-actions">
            <Link className="nr-digital-btn w-inline-block" to="/contact-us">
              {"Talk Our Expert"}
              <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M5 19L19 5M5 5H19V19">

                </path>
              </svg>
            </Link>
            <a href="#services" className="nr-digital-ghost w-inline-block">
              {"Explore More"}
              <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M5 19L19 5M5 5H19V19">

                </path>
              </svg>
            </a>
          </div>
        </div>
        <div className="nr-digital-illustration">
          <div aria-label="Illustration of local search and organic traffic" role="img" className="nr-seo-scene">
            <div aria-hidden="true" className="nr-seo-halo">

            </div>
            <div className="nr-seo-screen">
              <div className="nr-seo-query">
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                  <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6">

                  </path>
                </svg>
                {"SEO company in Mohali"}
              </div>
              <div className="nr-seo-stat">
                {"Organic traffic "}
                <span className="nr-seo-chip">
                  {"Search overview"}
                </span>
              </div>
              <svg fill="none" viewBox="0 0 400 182" className="nr-seo-graph">
                <path stroke="var(--color-marketing-services-surface-26)" strokeWidth="1" strokeDasharray="4 6" d="M0 32H400M0 72H400M0 112H400M0 152H400">

                </path>
                <path fill="var(--color-marketing-services-surface-27)" d="M0 149L55 121 91 129 140 81 179 101 230 62 279 77 334 27 366 39 396 10V180H0Z">

                </path>
                <path stroke="var(--color-accent)" strokeWidth="6" d="M0 149L55 121 91 129 140 81 179 101 230 62 279 77 334 27 366 39 396 10">

                </path>
                <g fill="var(--color-white)" stroke="var(--color-accent)" strokeWidth="5">
                  <circle cx="140" cy="81" r="7">

                  </circle>
                  <circle cx="230" cy="62" r="7">

                  </circle>
                  <circle cx="334" cy="27" r="7">

                  </circle>
                </g>
              </svg>
            </div>
            <div className="nr-seo-pin">
              <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

                </path>
              </svg>
              {"Local SEO"}
            </div>
            <div className="nr-seo-rank">
              <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M3 4h18v14H3zM8 21h8M12 18v3M6 14l4-4 3 2 5-5">

                </path>
              </svg>
              {"Search visibility"}
            </div>
            <div className="nr-seo-lens">
              <svg stroke="currentColor" strokeLinecap="round" fill="none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true" className="nr-seo-searchglass">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6">

                </path>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
    <section id="services" className="nr-digital-section">
      <div className="nr-digital-center">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Our SEO Services"}
        </div>
        <h2 className="nr-digital-heading">
          {"Complete Search Engine Optimization Solutions for "}
          <span className="nr-digital-accent">
            {"Business Growth"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"SEO involves more than adding keywords to website pages. It requires a combination of technical improvements, useful content, relevant search targeting and website authority."}
        </p>
        <p className="nr-digital-copy">
          {"Kaswebtech Solutions offers specialized SEO services to address the different factors that influence organic search performance."}
        </p>
      </div>
      <div className="nr-service-matrix">
        <ServiceFlipCard title="SEO Audit and Website Analysis" description="We check your site’s content, structure and technical health to identify what may be limiting search visibility.">
          <span className="nr-service-violet">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M3 4h18v14H3zM8 21h8M12 18v3M6 14l4-4 3 2 5-5">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"SEO Audit and Website Analysis"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Keyword Research and SEO Strategy" description="We compare search intent, competition and traffic potential to find keywords that fit your business.">
          <span className="nr-service-pink">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Keyword Research and SEO Strategy"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="On-Page SEO Optimization" description="We refine titles, headings and page copy so visitors and search engines can understand each page.">
          <span className="nr-service-sky">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"On-Page SEO Optimization"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Technical SEO Services" description="We identify issues that prevent search engines from crawling, rendering and indexing important pages.">
          <span className="nr-service-mint">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M4 3l17 8-8 2-2 8zM14 14l6 6">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Technical SEO Services"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Off-Page SEO and Link Building" description="We look for relevant backlinks and brand mentions that strengthen your website’s reputation.">
          <span className="nr-service-orange">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M8 10l8-5M8 14l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Off-Page SEO and Link Building"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Local SEO Services in Mohali and Chandigarh" description="We improve your business details and local pages so customers in Mohali and Chandigarh can find you.">
          <span className="nr-service-violet">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Local SEO Services in Mohali and Chandigarh"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="SEO Content Writing and Optimization" description="We write and refine content around your customers’ questions, search intent and business needs.">
          <span className="nr-service-pink">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M3 21l4-11L20 3l-5 13zM3 21l7-7M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"SEO Content Writing and Optimization"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="eCommerce SEO Services" description="We organize product pages, collections and filters to help shoppers discover your products.">
          <span className="nr-service-sky">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M2 7h20v14H2zM8 7V3h8v4M2 12h20M12 11v3">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"eCommerce SEO Services"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Competitor SEO Analysis" description="We compare competitor keywords, content and links to find search opportunities for your website.">
          <span className="nr-service-mint">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M4 20l6-6 4 3 7-12M14 5h7v7">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Competitor SEO Analysis"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="AI Search Optimization (AIO, AEO and GEO)" description="We structure your content and business information so AI search systems can understand your services.">
          <span className="nr-service-orange">
            <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
              <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"AI Search Optimization (AIO, AEO and GEO)"}
          </span>
        </ServiceFlipCard>
      </div>
      <div className="nr-seo-interactions w-embed w-script">

      </div>
    </section>
    <section className="nr-seo-process">
      <div className="nr-digital-center">
        <h2 className="nr-digital-heading">
          {"Our SEO "}
          <span className="nr-digital-accent">
            {"Process"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"We follow a clear SEO process to understand your website, identify opportunities and implement relevant optimization activities."}
        </p>
      </div>
      <div className="nr-digital-steps">
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"01"}
          </b>
          <h3 className="nr-digital-stage">
            {"Website Analysis"}
          </h3>
        </div>
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"02"}
          </b>
          <h3 className="nr-digital-stage">
            {"Keyword and Competitor Research"}
          </h3>
        </div>
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"03"}
          </b>
          <h3 className="nr-digital-stage">
            {"SEO Strategy Development"}
          </h3>
        </div>
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"04"}
          </b>
          <h3 className="nr-digital-stage">
            {"SEO Implementation"}
          </h3>
        </div>
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"05"}
          </b>
          <h3 className="nr-digital-stage">
            {"Performance Monitoring"}
          </h3>
        </div>
        <div className="nr-seo-step">
          <b className="nr-digital-number">
            {"06"}
          </b>
          <h3 className="nr-digital-stage">
            {"Continuous Optimization"}
          </h3>
        </div>
      </div>
    </section>
    <section className="nr-digital-section">
      <div className="nr-digital-center">
        <h2 className="nr-digital-heading">
          {"Why Choose Kaswebtech Solutions for "}
          <span className="nr-digital-accent">
            {"SEO Services?"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Choosing an SEO partner means working with a team that understands your website, target customers and business objectives."}
        </p>
      </div>
      <div className="nr-digital-reasons">
        <div className="nr-seo-strategy">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M3 21l4-11L20 3l-5 13zM3 21l7-7M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"Business-Focused SEO Strategies"}
          </h3>
          <p className="nr-digital-copy">
            {"We plan optimization activities around your products, services, target audience and competitive environment."}
          </p>
        </div>
        <div className="nr-seo-expertise">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"Technical and Content Expertise"}
          </h3>
          <p className="nr-digital-copy">
            {"Our approach considers website infrastructure, content relevance, page structure and search accessibility together."}
          </p>
        </div>
        <div className="nr-seo-local">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"Local Search Understanding"}
          </h3>
          <p className="nr-digital-copy">
            {"We help businesses target relevant location-based searches in Mohali, Chandigarh and other agreed service areas."}
          </p>
        </div>
        <div className="nr-seo-commerce">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M2 7h20v14H2zM8 7V3h8v4M2 12h20M12 11v3">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"Website and eCommerce SEO"}
          </h3>
          <p className="nr-digital-copy">
            {"Our website development experience helps us consider technical and structural SEO requirements for business websites and online stores."}
          </p>
        </div>
        <div className="nr-seo-awareness">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"AI Search Awareness"}
          </h3>
          <p className="nr-digital-copy">
            {"We consider topical relevance, structured information and answer-focused content as part of an evolving search optimization strategy."}
          </p>
        </div>
        <div className="nr-seo-tracking">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M4 20l6-6 4 3 7-12M14 5h7v7">

              </path>
            </svg>
          </div>
          <h3 className="nr-seo-benefit">
            {"Performance Monitoring"}
          </h3>
          <p className="nr-digital-copy">
            {"We focus on relevant search indicators and use available data to guide improvement recommendations."}
          </p>
        </div>
      </div>
    </section>
    <section className="nr-digital-section">
      <div className="nr-digital-center">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"SEO Services for Different Industries"}
        </div>
        <h2 className="nr-digital-heading">
          {"Search Optimization Based on "}
          <span className="nr-digital-accent">
            {"Your Business Model"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Different industries have different customer journeys, competitors and search requirements. Our SEO recommendations consider your business type and target audience."}
        </p>
      </div>
      <div className="nr-industry-grid">
        <div className="nr-industry-card">
          <div className="nr-industry-apricot">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M3 9h18v12H3zM8 9V6a4 4 0 0 1 8 0v3">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"eCommerce Businesses"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-rose">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M12 21C-8 8 6-1 12 7c6-8 20 1 0 14z">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Healthcare and Wellness"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-violet">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Education and Training Institutes"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-mint">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Real Estate and Construction"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-sky">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M2 7h20v14H2zM8 7V3h8v4M2 12h20M12 11v3">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Professional Service Providers"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-lilac">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M3 4h18v14H3zM8 21h8M12 18v3M6 14l4-4 3 2 5-5">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Technology and Software Companies"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-gold">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Local Businesses"}
          </div>
        </div>
        <div className="nr-industry-card">
          <div className="nr-industry-aqua">
            <svg stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-industry-icon">
              <path d="M4 20l6-6 4 3 7-12M14 5h7v7">

              </path>
            </svg>
          </div>
          <div className="nr-industry-title">
            {"Startups and Growing Companies"}
          </div>
        </div>
      </div>
    </section>
    <section id="consult" className="nr-digital-close">
      <div className="nr-digital-inner">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Ready to Improve Your Website's Search Visibility?"}
        </div>
        <h2 className="nr-digital-invite">
          {"Let's Build an SEO Strategy Around "}
          <span className="nr-digital-accent">
            {"Your Business Goals"}
          </span>
        </h2>
        <p className="nr-digital-light">
          {"Whether you want to increase organic website traffic, strengthen local search visibility, optimize an eCommerce website or attract more relevant enquiries, Kaswebtech Solutions can help you explore the right SEO approach."}
        </p>
        <p className="nr-digital-light">
          {"Tell us about your website, industry and target audience. Our team will discuss your requirements and the SEO activities that may support your business objectives."}
        </p>
        <div className="nr-digital-links">
          <Link className="nr-digital-btn w-inline-block" to="/contact-us">
            {"Talk Our Expert"}
            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
              <path d="M5 19L19 5M5 5H19V19">

              </path>
            </svg>
          </Link>
          <a href="tel:+917973001728" className="nr-digital-outline w-inline-block">
            {"Call +91 797 300 1728"}
            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
              <path d="M5 19L19 5M5 5H19V19">

              </path>
            </svg>
          </a>
        </div>
      </div>
    </section>
    <FaqSection id="seo-services-faq" title="Frequently Asked " highlight="Questions About SEO Services" items={seoServicesFaqs} />
  </>
}
