import { useState } from 'react'
import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import ServiceFlipCard from '../components/ui/ServiceFlipCard.jsx'
import { emailMarketingFaqs } from '../data/emailMarketingFaqs.js'
import '../styles/pages/email-marketing-services.css'

export default function EmailMarketingPage() {
  return <>
    <div>
      <div className="nr-digital-sunrise">
        <section className="nr-digital-hero">
          <div className="nr-digital-column">
            <div className="nr-digital-label">
              <span className="nr-digital-dot">

              </span>
              {"Email Marketing Services"}
            </div>
            <h1 className="nr-seo-headline">
              {"Email Marketing Services That Help Your "}
              <span className="nr-digital-accent">
                {"Business Grow"}
              </span>
            </h1>
            <h3 className="nr-seo-subheading">
              {"Turn Customer Emails into Meaningful Business Opportunities"}
            </h3>
            <p className="nr-digital-copy">
              {"Looking for professional email marketing services to connect with customers and grow your business? Kaswebtech Solutions helps businesses create targeted email campaigns, automate customer communication and build stronger relationships through effective email marketing."}
            </p>
            <p className="nr-digital-copy">
              {"From promotional campaigns and newsletters to email automation and lead nurturing, we develop email marketing solutions aligned with your business goals."}
            </p>
            <div className="nr-digital-actions">
              <Link className="nr-digital-btn w-inline-block" to="/contact-us#k3-full-name">
                {"Get an Email Marketing Consultation"}
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                  <path d="M5 19L19 5M5 5H19V19">

                  </path>
                </svg>
              </Link>
              <a href="#services" className="nr-digital-ghost w-inline-block">
                {"Explore Services"}
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                  <path d="M5 19L19 5M5 5H19V19">

                  </path>
                </svg>
              </a>
            </div>
          </div>
          <div className="em-art">
            <svg xmlns="http://www.w3.org/2000/svg" className="nr-wa-art" viewBox="0 0 540 500" role="img" aria-label="An email campaign with an open envelope, newsletter and delivery confirmation">
              <defs>
                <linearGradient id="peach" x2="0" y2="1">
                  <stop stopColor="var(--color-email-marketing-surface)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-email-marketing-surface-2)">

                  </stop>
                </linearGradient>
                <linearGradient id="fold" x2=".3" y2="1">
                  <stop stopColor="var(--color-email-marketing-surface-3)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-email-marketing-surface-4)">

                  </stop>
                </linearGradient>
                <linearGradient id="violet" x2="1" y2=".75">
                  <stop stopColor="var(--color-email-marketing-surface-5)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-email-marketing-surface-6)">

                  </stop>
                </linearGradient>
                <filter id="drop" x="-60%" width="220%" y="-80%" height="280%">
                  <feDropShadow dx="0" dy="12" stdDeviation="11" floodColor="var(--color-email-marketing-surface-7)" floodOpacity=".18">

                  </feDropShadow>
                </filter>
              </defs>
              <circle cx="272" cy="251" r="202" fill="url(#peach)">

              </circle>
              <circle cx="272" cy="251" r="225" stroke="var(--color-email-marketing-surface-8)" strokeWidth="1.8" strokeDasharray="4 7" fill="none">

              </circle>
              <path d="M49 204q24 0 24-24q0 24 24 24q-24 0-24 24q0-24-24-24M366 42q16 0 16-16q0 16 16 16q-16 0-16 16q0-16-16-16" fill="var(--color-whatsapp-marketing-surface-12)">

              </path>
              <g transform="rotate(-8 267 256)" filter="url(#drop)">
                <path d="M102 199L245 84Q267 66 289 84L432 199V377Q432 401 408 401H126Q102 401 102 377Z" fill="var(--color-email-marketing-surface-9)">

                </path>
                <rect x="131" y="116" width="272" height="241" rx="16" fill="var(--color-email-marketing-surface-10)">

                </rect>
                <rect x="133" y="105" width="268" height="236" rx="16" fill="var(--color-white)" stroke="var(--color-email-marketing-surface-11)" strokeWidth="2">

                </rect>
                <circle cx="170" cy="139" r="15" fill="var(--color-email-marketing-surface-12)">

                </circle>
                <path d="M163 140L168 145L178 134" fill="none" stroke="var(--color-white)" strokeWidth="3" strokeLinecap="round">

                </path>
                <rect x="198" y="129" width="110" height="8" rx="4" fill="var(--color-email-marketing-surface-13)">

                </rect>
                <rect x="198" y="143" width="73" height="6" rx="3" fill="var(--color-email-marketing-surface-14)">

                </rect>
                <rect x="155" y="169" width="224" height="74" rx="9" fill="var(--color-email-marketing-surface-15)">

                </rect>
                <circle cx="342" cy="194" r="12" fill="var(--color-email-marketing-surface-16)">

                </circle>
                <path d="M222 243L279 190L340 243Z" fill="var(--color-email-marketing-surface-17)">

                </path>
                <path d="M155 229L203 184L270 243H164Q155 243 155 234" fill="url(#violet)">

                </path>
                <path d="M188 262H341M220 278H303" stroke="var(--color-email-marketing-surface-18)" strokeLinecap="round" strokeWidth="8">

                </path>
                <path d="M102 199L267 310L432 199V378Q432 401 409 401H125Q102 401 102 378Z" fill="url(#fold)">

                </path>
                <path d="M108 393L240 287Q267 266 294 287L426 393Q420 401 409 401H125Q114 401 108 393" fill="url(#fold)" stroke="var(--color-email-marketing-surface-19)" strokeWidth="2">

                </path>
                <circle cx="267" cy="323" r="36" fill="var(--color-white)">

                </circle>
                <text x="267" y="338" fontFamily="Helvetica,Arial" fontWeight="700" fontSize="49" textAnchor="middle" fill="var(--color-email-marketing-surface-20)">
                  {"@"}
                </text>
              </g>
              <g transform="translate(406 86) rotate(12)" filter="url(#drop)">
                <rect width="93" height="93" rx="25" fill="url(#violet)" stroke="var(--color-white)" strokeWidth="4">

                </rect>
                <path d="M17 42L75 18L54 77L41 53Z" fill="var(--color-white)">

                </path>
                <path d="M41 53L75 18L47 62L40 71Z" fill="var(--color-whatsapp-marketing-surface-21)">

                </path>
              </g>
              <g transform="translate(24 81) rotate(-6)" filter="url(#drop)">
                <rect width="150" height="58" rx="18" fill="var(--color-white)">

                </rect>
                <circle cx="32" cy="29" r="18" fill="var(--color-social-services-peach-surface)">

                </circle>
                <path d="M22 22H42V36H22ZM22 22L32 30L42 22" fill="none" stroke="var(--color-email-marketing-surface-21)" strokeWidth="2">

                </path>
                <text x="59" y="36" fontFamily="Helvetica,Arial" fontWeight="bold" fontSize="19" fill="var(--color-post-news-surface)">
                  {"Inbox"}
                </text>
                <circle cx="142" cy="4" r="17" fill="var(--color-email-marketing-surface-22)" stroke="var(--color-white)" strokeWidth="3">

                </circle>
                <text x="142" y="10" textAnchor="middle" fontSize="17" fontWeight="bold" fill="var(--color-white)">
                  {"1"}
                </text>
              </g>
              <g transform="translate(312 364) rotate(6)" filter="url(#drop)">
                <rect width="197" height="68" rx="19" fill="var(--color-white)">

                </rect>
                <circle cx="36" cy="34" r="20" fill="var(--color-email-marketing-surface-23)">

                </circle>
                <path d="M26 34L33 41L46 27" fill="none" stroke="var(--color-email-marketing-surface-24)" strokeWidth="3.5" strokeLinecap="round">

                </path>
                <text x="66" y="41" fontSize="21" fontWeight="bold" fontFamily="Helvetica,Arial" fill="var(--color-whatsapp-marketing-surface-14)">
                  {"Delivered"}
                </text>
              </g>
              <path d="M53 297C-16 326 57 383 63 339S-5 397 130 436" stroke="var(--color-email-marketing-surface-25)" fill="none" strokeWidth="3" strokeDasharray="6 6">

              </path>
            </svg>
          </div>
        </section>
      </div>
      <section id="services" className="nr-digital-section">
        <div className="nr-digital-center">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"What we do"}
          </div>
          <h2 className="nr-digital-heading">
            {"Our "}
            <span className="nr-digital-accent">
              {"Email Marketing Services"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"We provide email marketing solutions to help businesses communicate with customers, nurture leads and promote their products and services."}
          </p>
          <p className="nr-digital-copy">
            {"Our focus is to deliver relevant messages to the right audience, encourage engagement and create more opportunities for conversions."}
          </p>
        </div>
        <div className="nr-service-matrix">
          <ServiceFlipCard title="Email Marketing Strategy" description="We develop customized email marketing strategies based on your business objectives, audience interests and customer journey to make every campaign more purposeful.">
            <span className="nr-service-violet">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M12 3A9 9 0 1 0 21 12M12 8A4 4 0 1 0 16 12M12 12L21 3M17 3V7H21">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Marketing Strategy"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email Campaign Management" description="We plan, create, schedule and manage email campaigns for product promotions, business announcements, offers and customer engagement.">
            <span className="nr-service-pink">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M3 5H21V19H3ZM3 6L12 13L21 6">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Campaign Management"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email Design & Content Creation" description="We create professional email templates, engaging subject lines and persuasive email content that communicate your message clearly and reflect your brand identity.">
            <span className="nr-service-sky">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M4 3H20V21H4ZM4 9H20M11 9V21">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Design & Content Creation"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email Automation & Drip Campaigns" description="We set up automated email sequences for welcome messages, lead nurturing, follow-ups and customer engagement based on supported triggers and workflows.">
            <span className="nr-service-mint">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M3 3H10V10H3ZM14 14H21V21H14ZM10 6H18V10M6 10V18H10">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Automation & Drip Campaigns"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Newsletter Marketing" description="Keep your subscribers informed through professionally designed newsletters featuring company updates, useful content, new products and special offers.">
            <span className="nr-service-orange">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M3 3H18V20H3ZM18 8H22V20H18M7 8H14M7 12H14M7 16H11">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Newsletter Marketing"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email List Management & Segmentation" description="We help organize and segment your subscriber lists based on relevant customer information and interests to support more targeted email communication.">
            <span className="nr-service-violet">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M3 5H21L14 13V19L10 21V13Z">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email List Management & Segmentation"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email Performance Tracking & Optimization" description="We monitor campaign performance through metrics such as delivery rate, clicks, conversions and engagement to identify opportunities for improvement.">
            <span className="nr-service-pink">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M3 3V21H22M8 16V11M13 16V5M18 16V9">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Performance Tracking & Optimization"}
            </span>
          </ServiceFlipCard>
          <ServiceFlipCard title="Email Platform Setup & Integration" description="We help configure suitable email marketing platforms and connect supported tools with your website, CRM or other business systems to streamline campaign management.">
            <span className="nr-service-sky">
              <svg stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-service-drawing">
                <path d="M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21">

                </path>
              </svg>
            </span>
            <span className="nr-service-name">
              {"Email Platform Setup & Integration"}
            </span>
          </ServiceFlipCard>
        </div>
        <div className="nr-seo-interactions w-embed w-script">

        </div>
      </section>
      <section className="nr-digital-section em-journey">
        <div>
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"Campaign examples"}
          </div>
          <h2 className="nr-digital-heading">
            {"Email Marketing That Supports Every Stage of the "}
            <span className="nr-digital-accent">
              {"Customer Journey"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"Email marketing can help businesses communicate with customers at different stages of their relationship with a brand."}
          </p>
          <p className="nr-digital-copy">
            {"With suitable campaigns and automation, you can:"}
          </p>
          <ul>
            <li>
              {"Welcome new subscribers."}
            </li>
            <li>
              {"Follow up with potential customers."}
            </li>
            <li>
              {"Share product updates and special offers."}
            </li>
            <li>
              {"Send newsletters and company announcements."}
            </li>
            <li>
              {"Re-engage inactive subscribers."}
            </li>
            <li>
              {"Build long-term customer relationships."}
            </li>
          </ul>
          <p className="nr-digital-copy">
            {"Kaswebtech Solutions helps organize these activities through relevant email campaigns and automated communication workflows."}
          </p>
        </div>
        <EmailPreview />
      </section>
      <section className="nr-digital-section">
        <div className="nr-digital-center">
          <h2 className="nr-digital-heading">
            {"Why Choose Kaswebtech Solutions for "}
            <span className="nr-digital-accent">
              {"Email Marketing?"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"We focus on creating email marketing campaigns that support your business communication and customer engagement goals."}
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
              {"Customized Campaigns"}
            </h3>
            <p className="nr-digital-copy">
              {"Email strategies tailored to your business and audience."}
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
              {"Professional Email Designs"}
            </h3>
            <p className="nr-digital-copy">
              {"Branded templates and clear marketing messages."}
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
              {"Marketing Automation"}
            </h3>
            <p className="nr-digital-copy">
              {"Automated workflows for customer communication and lead nurturing."}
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
              {"Audience Segmentation"}
            </h3>
            <p className="nr-digital-copy">
              {"More relevant messaging for different subscriber groups."}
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
              {"Performance Monitoring"}
            </h3>
            <p className="nr-digital-copy">
              {"Track campaign activity and identify improvements."}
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
              {"Reliable Campaign Practices"}
            </h3>
            <p className="nr-digital-copy">
              {"Follow applicable email marketing requirements and deliverability best practices."}
            </p>
          </div>
        </div>
      </section>
      <section className="nr-seo-process">
        <div className="nr-digital-center">
          <h2 className="nr-digital-heading">
            {"Our Email Marketing "}
            <span className="nr-digital-accent">
              {"Process"}
            </span>
          </h2>
        </div>
        <div className="nr-digital-steps">
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"01"}
            </b>
            <h3 className="nr-digital-stage">
              {"Business & Audience Research"}
            </h3>
            <p className="nr-digital-copy">
              {"We understand your business, target customers, marketing objectives and email campaign requirements."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"02"}
            </b>
            <h3 className="nr-digital-stage">
              {"Strategy & Campaign Planning"}
            </h3>
            <p className="nr-digital-copy">
              {"We plan email topics, subscriber segments, campaign schedules and communication goals."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"03"}
            </b>
            <h3 className="nr-digital-stage">
              {"Email Design & Content Creation"}
            </h3>
            <p className="nr-digital-copy">
              {"We prepare branded email templates, subject lines and campaign content suited to your audience."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"04"}
            </b>
            <h3 className="nr-digital-stage">
              {"Campaign Setup & Automation"}
            </h3>
            <p className="nr-digital-copy">
              {"We configure campaigns, subscriber segments, automation workflows and supported integrations."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"05"}
            </b>
            <h3 className="nr-digital-stage">
              {"Campaign Launch & Monitoring"}
            </h3>
            <p className="nr-digital-copy">
              {"We schedule and monitor email campaigns, reviewing delivery, clicks and audience engagement."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"06"}
            </b>
            <h3 className="nr-digital-stage">
              {"Performance Analysis & Optimization"}
            </h3>
            <p className="nr-digital-copy">
              {"We evaluate campaign results and identify improvements for future email marketing activities."}
            </p>
          </div>
        </div>
      </section>
      <section className="nr-digital-section">
        <div className="nr-digital-center">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"Who we work with"}
          </div>
          <h2 className="nr-digital-heading">
            {"Email Marketing Solutions for "}
            <span className="nr-digital-accent">
              {"Different Businesses"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"Our email marketing services can be customized for:"}
          </p>
        </div>
        <div className="nr-industry-grid">
          <div className="nr-industry-card">
            <div className="nr-industry-apricot">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"eCommerce and online stores"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-rose">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M4 8h16l2 13H2zM8 9V6a4 4 0 1 1 8 0v3">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Retail and product-based businesses"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-violet">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Real estate businesses"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-mint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Education and training institutes"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-sky">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Professional service providers"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-lilac">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M3 4H21V16H3ZM12 16V20M7 20H17">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"IT and technology companies"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-gold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M3 17L10 10L14 14L22 5M14 5H22V13">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Startups and growing businesses"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-aqua">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"B2B companies"}
            </div>
          </div>
        </div>
        <p className="nr-digital-copy em-tail">
          {"Whether you want to promote products, nurture leads, share newsletters or improve customer retention, we can help plan an email marketing strategy suited to your business."}
        </p>
      </section>
      <section id="consult" className="nr-digital-close">
        <div className="nr-digital-inner">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"Get in touch"}
          </div>
          <h2 className="nr-digital-invite">
            {"Ready to Improve Your "}
            <span className="nr-digital-accent">
              {"Email Marketing?"}
            </span>
          </h2>
          <p className="nr-digital-light">
            {"Build stronger customer relationships and create more business opportunities with professionally managed email marketing campaigns."}
          </p>
          <p className="nr-digital-light">
            {"Partner with Kaswebtech Solutions for email strategy, campaign management, automation and newsletter marketing tailored to your business."}
          </p>
          <p className="nr-digital-light">
            {"Contact our team today to discuss your email marketing requirements."}
          </p>
          <div className="nr-digital-links">
            <Link className="nr-digital-btn w-inline-block" to="/contact-us">
              {"Contact Our Team"}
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
      <FaqSection id="email-marketing-services-faq" title="Frequently Asked " highlight="Questions" items={emailMarketingFaqs} />
    </div>
  </>
}

const emailExamples = [
  { id: 'welcome', label: 'Welcome', type: 'New subscriber', subject: 'Welcome to the studio!', copy: 'Thanks for joining us. Start with our guide to choosing the right print for your space.' },
  { id: 'newsletter', label: 'Newsletter', type: 'Monthly newsletter', subject: 'Inside the studio this month', copy: 'Meet our newest artist, explore three fresh prints and see how we frame a gallery wall.' },
  { id: 'follow-up', label: 'Follow-up', type: 'After a purchase', subject: 'How does your new print look?', copy: 'We’d love to see where you hung it. Reply with a photo or tell us how it turned out.' },
]

function EmailPreview() {
  const [selectedExample, setSelectedExample] = useState(0)
  const example = emailExamples[selectedExample]
  return (
    <div className="em-sample">
      <div className="em-window">
        <div className="ep-bar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 5H22V19H2ZM2 5L12 13L22 5" /></svg>
          Email preview<span aria-hidden="true">•••</span>
        </div>
        <div className="ep-panel" data-template={example.id} aria-live="polite" aria-atomic="true">
          <small id="ep-type">{example.type}</small>
          <b id="ep-subject">{example.subject}</b>
          <div id="ep-copy">{example.copy}</div>
        </div>
        <div className="kx-options" role="group" aria-label="Email preview examples">
          {emailExamples.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selectedExample} onClick={() => setSelectedExample(index)}>{item.label}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
