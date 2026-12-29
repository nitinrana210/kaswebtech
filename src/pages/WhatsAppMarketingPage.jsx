import { useState } from 'react'
import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { SwiperSlide } from 'swiper/react'
import { CarouselProvider, ReferenceCarousel, CarouselPagination, useReferenceCarousels } from '../components/ui/ReferenceCarousel.jsx'
import { whatsAppMarketingFaqs } from '../data/whatsAppMarketingFaqs.js'
import '../styles/pages/whatsapp-marketing-services.css'

export default function WhatsAppMarketingPage() {
  return <CarouselProvider><WhatsAppMarketingContent /></CarouselProvider>
}

function WhatsAppMarketingContent() {
  const { moveCarousel } = useReferenceCarousels()
  return <>
    <div className="nr-social-page">
      <section className="nr-social-hero">
        <div>
          <div className="nr-social-eyebrow">
            {"WhatsApp Marketing Services for Business Growth"}
          </div>
          <h1 className="nr-social-headline">
            {"Connect with Customers and Grow Your Business Through "}
            <span className="nr-social-accent">
              {"WhatsApp Marketing"}
            </span>
          </h1>
          <p className="nr-social-copy">
            {"Looking for effective WhatsApp marketing solutions for your business? Kaswebtech Solutions helps businesses connect with customers, manage enquiries and improve communication through WhatsApp marketing, automation and integration services."}
          </p>
          <p className="nr-social-copy">
            {"From promotional messaging and broadcast campaigns to WhatsApp chatbots and Business API integration, we develop solutions that support customer engagement and business communication."}
          </p>
          <div className="nr-social-actions">
            <Link className="nr-social-consult" to="/contact-us#k3-full-name">
              {"Get a Consultation"}
            </Link>
            <a className="nr-social-contact" href="#services">
              {"Explore Services"}
            </a>
          </div>
        </div>
        <div className="nr-wa-design">
          <svg className="nr-wa-art" role="img" aria-label="WhatsApp customer enquiry and automated reply" viewBox="0 0 540 515" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wa-bg" x2=".2" y2="1">
                <stop stopColor="var(--color-whatsapp-marketing-surface)">

                </stop>
                <stop offset="1" stopColor="var(--color-whatsapp-marketing-surface-2)">

                </stop>
              </linearGradient>
              <linearGradient id="wa-front" x1=".15" x2=".8" y2="1">
                <stop stopColor="var(--color-whatsapp-marketing-surface-3)">

                </stop>
                <stop offset=".52" stopColor="var(--color-whatsapp-marketing-surface-4)">

                </stop>
                <stop offset="1" stopColor="var(--color-whatsapp-marketing-surface-5)">

                </stop>
              </linearGradient>
              <linearGradient id="wa-side" x2="0" y2="1">
                <stop stopColor="var(--color-whatsapp-marketing-surface-6)">

                </stop>
                <stop offset=".8" stopColor="var(--color-whatsapp-marketing-surface-7)">

                </stop>
                <stop offset="1" stopColor="var(--color-whatsapp-marketing-surface-8)">

                </stop>
              </linearGradient>
              <filter id="wa-shadow" x="-60%" width="220%" y="-80%" height="280%">
                <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="var(--color-whatsapp-marketing-surface-9)" floodOpacity=".18">

                </feDropShadow>
              </filter>
              <filter id="wa-soft" x="-60%" width="220%" y="-80%" height="280%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="var(--color-whatsapp-marketing-surface-10)" floodOpacity=".24">

                </feDropShadow>
              </filter>
            </defs>
            <circle cx="271" cy="256" r="209" fill="url(#wa-bg)">

            </circle>
            <circle cx="271" cy="256" r="229" stroke="var(--color-whatsapp-marketing-surface-11)" strokeDasharray="4 7" fill="none">

            </circle>
            <ellipse cx="271" cy="256" rx="267" ry="87" transform="rotate(-25 271 256)" fill="none" stroke="var(--color-white)" strokeWidth="2.4">

            </ellipse>
            <path d="M49 171q25 0 25-25q0 25 25 25q-25 0-25 25q0-25-25-25M401 63q17 0 17-17q0 17 17 17q-17 0-17 17q0-17-17-17" fill="var(--color-whatsapp-marketing-surface-12)">

            </path>
            <g transform="translate(270 254) rotate(-12)" filter="url(#wa-shadow)">
              <rect x="-123" y="-109" width="244" height="244" rx="64" fill="url(#wa-side)">

              </rect>
              <rect x="-118" y="-122" width="244" height="244" rx="64" fill="url(#wa-front)" stroke="var(--color-whatsapp-marketing-surface-13)" strokeWidth="3">

              </rect>
              <g transform="translate(-109 -113) scale(2.24)" filter="url(#wa-soft)">
                <path fill="none" stroke="var(--color-white)" strokeWidth="6" d="M17 85L22 66A35 35 0 1 1 36 80Z">

                </path>
                <path fill="var(--color-white)" d="M37 30Q40 29 42 32L47 44L42 50Q46 58 57 62L62 56L73 61Q75 62 73 67Q70 75 59 72Q34 64 30 42Q29 34 37 30Z">

                </path>
              </g>
            </g>
            <g fontFamily="Helvetica,Arial,sans-serif" fill="var(--color-whatsapp-marketing-surface-14)" fontSize="19" fontWeight="bold">
              <g transform="translate(30 67) rotate(-4)" filter="url(#wa-shadow)">
                <path d="M0 21Q0 0 21 0H264Q285 0 285 21V48Q285 69 264 69H77L55 85V69H21Q0 69 0 48Z" fill="var(--color-white)">

                </path>
                <circle cx="35" cy="34" r="20" fill="var(--color-whatsapp-marketing-surface-15)">

                </circle>
                <g stroke="var(--color-whatsapp-marketing-surface-16)" strokeWidth="2" fill="none" strokeLinejoin="round">
                  <path d="M26 30L35 25L44 30V40L35 45L26 40ZM26 30L35 35L44 30M35 35V45M31 28L40 33">

                  </path>
                </g>
                <text x="65" y="41">
                  {"Where’s my order?"}
                </text>
              </g>
              <g transform="translate(212 364) rotate(4)" filter="url(#wa-shadow)">
                <path d="M0 21Q0 0 21 0H273Q294 0 294 21V51Q294 72 273 72H21Q0 72 0 51V21Z" fill="var(--color-white)">

                </path>
                <circle cx="36" cy="36" r="20" fill="var(--color-whatsapp-marketing-surface-17)">

                </circle>
                <path d="M26 36L32 42L45 29" stroke="var(--color-whatsapp-marketing-surface-18)" strokeWidth="3" fill="none" strokeLinecap="round">

                </path>
                <text x="66" y="43">
                  {"Out for delivery"}
                </text>
                <path d="M239 36L246 43L260 28M251 39L255 43L269 28" fill="none" stroke="var(--color-whatsapp-marketing-surface-19)" strokeWidth="3" strokeLinecap="round">

                </path>
              </g>
            </g>
            <g transform="translate(421 138) rotate(10)" filter="url(#wa-shadow)">
              <rect width="81" height="81" rx="22" fill="var(--color-whatsapp-marketing-surface-20)" stroke="var(--color-white)" strokeWidth="4">

              </rect>
              <path d="M15 37L64 16L47 66L36 46Z" fill="var(--color-white)">

              </path>
              <path d="M36 46L64 16L41 54L35 61Z" fill="var(--color-whatsapp-marketing-surface-21)">

              </path>
            </g>
            <g transform="translate(35 335) rotate(-9)" filter="url(#wa-shadow)">
              <rect width="111" height="59" rx="29" fill="var(--color-white)">

              </rect>
              <g fill="var(--color-whatsapp-marketing-surface-22)">
                <circle cx="30" cy="29" r="7">

                </circle>
                <circle cx="55" cy="29" r="7">

                </circle>
                <circle cx="80" cy="29" r="7">

                </circle>
              </g>
            </g>
            <path d="M161 433l-15 23M179 441l-4 22M144 418l-22 13" stroke="var(--color-whatsapp-marketing-surface-23)" strokeWidth="6" strokeLinecap="round">

            </path>
          </svg>
        </div>
      </section>
      <section id="services" className="nr-social-services">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our WhatsApp "}
            <span className="nr-social-accent">
              {"Marketing Services"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We provide WhatsApp marketing and automation solutions to help businesses manage customer conversations, promote their offerings and streamline communication."}
          </p>
          <p className="nr-social-copy">
            {"Our services are designed around your business goals, audience and communication requirements."}
          </p>
        </div>
        <ReferenceCarousel id="whatsapp-services" variant="social" className="nr-social-track">
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-mint">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Business API Integration"}
              </h3>
              <p className="nr-social-copy">
                {"Connect WhatsApp with your business applications and communication systems through WhatsApp Business Platform integration. We help configure suitable messaging workflows and integrations according to your business requirements."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-rose">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 5H21V17H9L4 21V17H3Z M7 9H17 M7 13H13">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Bulk Messaging Campaigns"}
              </h3>
              <p className="nr-social-copy">
                {"Communicate with opted-in customers through planned WhatsApp messaging campaigns. We help prepare promotional announcements, product updates, service information and business notifications."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-sky">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9H9L20 4V20L9 15H3ZM6 15L8 21H11L9 15M9 9V15">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Broadcast Campaigns"}
              </h3>
              <p className="nr-social-copy">
                {"Share relevant business updates, offers and announcements with customer audiences through suitable WhatsApp broadcast solutions. We help organize messaging campaigns around your communication goals."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-peach">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3V6M4 6H20V20H4ZM1 11V15M23 11V15M8 11V12M16 11V12M9 16H15">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Chatbot Development"}
              </h3>
              <p className="nr-social-copy">
                {"Automate routine customer conversations with customized WhatsApp chatbots. Create conversation flows for frequently asked questions, product information, service enquiries and customer assistance."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-blue">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 4L2 11L10 18V14Q18 14 22 21Q22 8 10 8Z">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Automated WhatsApp Replies"}
              </h3>
              <p className="nr-social-copy">
                {"Respond to common customer questions with automated WhatsApp messages. We help configure welcome messages, enquiry acknowledgements, frequently asked questions and other routine responses."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-lavender">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 4H21L14 13V19L10 21V13Z">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Lead Generation"}
              </h3>
              <p className="nr-social-copy">
                {"Make it easier for potential customers to connect with your business through WhatsApp. We help develop enquiry-focused campaigns and messaging workflows that encourage customer conversations."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-lemon">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 15V11A9 9 0 0 1 21 11V17Q21 21 13 21M3 11H7V17H3ZM21 11H17V17H21Z">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Customer Support Automation"}
              </h3>
              <p className="nr-social-copy">
                {"Organize customer support through structured WhatsApp communication workflows. Help customers access product information, order updates, service details and answers to common questions."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-mint">
                <svg className="nr-social-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 20V4M3 20H22M8 16V11M13 16V6M18 16V9">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"WhatsApp Campaign Management"}
              </h3>
              <p className="nr-social-copy">
                {"Get professional support with WhatsApp campaign planning, message creation, audience segmentation, scheduling and performance monitoring to keep your marketing activities organized."}
              </p>
            </div>
          </SwiperSlide>
        </ReferenceCarousel>
        <div className="nr-social-controls">
          <button type="button" className="nr-social-arrow" aria-label="Previous service" onClick={() => moveCarousel('whatsapp-services', 'previous')}><DirectionIcon angle={180} /></button>
          <CarouselPagination id="whatsapp-services" variant="social" />
          <button type="button" className="nr-social-arrow" aria-label="Next service" onClick={() => moveCarousel('whatsapp-services', 'next')}><DirectionIcon /></button>
        </div>
      </section>
      <section className="nr-social-reasons">
        <div className="nr-social-lead">
          <h2 className="nr-social-heading">
            {"Why Choose Kaswebtech Solutions for "}
            <span className="nr-social-accent">
              {"WhatsApp Marketing?"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We focus on practical WhatsApp marketing solutions that support customer communication, marketing activities and business operations."}
          </p>
          <p className="nr-social-copy">
            {"Our approach combines marketing strategy, technical integration and automation to create more effective customer communication."}
          </p>
          <WhatsAppChatDemo />
        </div>
        <div aria-label="At Kaswebtech Solutions, we focus on" className="nr-social-reasons-grid">
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Customized Marketing Strategies"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Solutions planned around your business objectives."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Business API Integration"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"WhatsApp integration support for business communication."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Smart Automation"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Automated replies and chatbot workflows for routine interactions."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Personalized Messaging"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Relevant communication for different customer segments."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Lead Management"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Organized workflows for customer enquiries and conversations."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Campaign Monitoring"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Review messaging activity and identify opportunities to improve."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-process">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our WhatsApp "}
            <span className="nr-social-accent">
              {"Marketing Process"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We follow a structured process to understand your requirements and implement suitable WhatsApp marketing solutions."}
          </p>
        </div>
        <div className="nr-social-process-grid">
          <article className="nr-social-step">
            <span className="nr-social-process-mint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M6 12l3-4 2 3 3-4">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"01. Business Requirement Analysis"}
            </h3>
            <p className="nr-social-copy">
              {"We understand your business model, target audience, communication needs and marketing objectives."}
            </p>
          </article>
          <article className="nr-social-step">
            <span className="nr-social-process-rose">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M21 3l-6 12-12 6L9 9zM14 10l-4 4">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"02. Strategy & Campaign Planning"}
            </h3>
            <p className="nr-social-copy">
              {"We plan messaging campaigns, customer segments and automation workflows according to your requirements."}
            </p>
          </article>
          <article className="nr-social-step">
            <span className="nr-social-process-sky">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M3 16L16 3l5 5L8 21H3zM13 6l5 5M13 21h8">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"03. WhatsApp Setup & Integration"}
            </h3>
            <p className="nr-social-copy">
              {"We assist with suitable WhatsApp Business tools, API integration and communication system configuration."}
            </p>
          </article>
          <article className="nr-social-step">
            <span className="nr-social-process-peach">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 4l20 8-20 8 3-8zM5 12h16">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"04. Message & Chatbot Development"}
            </h3>
            <p className="nr-social-copy">
              {"We prepare promotional messages, automated responses and chatbot conversation flows based on your business needs."}
            </p>
          </article>
          <article className="nr-social-step">
            <span className="nr-social-process-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M3 3v18h18M8 16v-4M13 16V6M18 16V9">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"05. Campaign Implementation"}
            </h3>
            <p className="nr-social-copy">
              {"We help implement approved campaigns and communication workflows for customers who have provided the required consent."}
            </p>
          </article>
          <article className="nr-social-step">
            <span className="nr-social-process-lavender">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M3 11a9 9 0 0 1 16-5l2 3V3m0 6h-6M21 13a9 9 0 0 1-16 5l-2-3v6m0-6h6">

                </path>
              </svg>
            </span>
            <h3 className="nr-social-title">
              {"06. Monitoring & Optimization"}
            </h3>
            <p className="nr-social-copy">
              {"We review campaign activity, customer interactions and available performance data to identify areas for improvement."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-industries">
        <div className="nr-social-lead">
          <h2 className="nr-social-heading">
            {"WhatsApp Marketing Solutions for "}
            <span className="nr-social-accent">
              {"Different Industries"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Our WhatsApp marketing services can be customized for businesses across different industries, including:"}
          </p>
          <p className="nr-social-copy">
            {"Whether you want to promote products, manage customer enquiries, automate responses or improve customer support, we can help develop a suitable WhatsApp communication solution."}
          </p>
        </div>
        <div className="nr-social-industries-grid">
          <article className="nr-social-industry">
            <span className="nr-social-industries-mint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0">

                </path>
              </svg>
            </span>
            {"eCommerce and online stores"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-rose">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M4 8h16l2 13H2zM8 9V6a4 4 0 1 1 8 0v3">

                </path>
              </svg>
            </span>
            {"Retail and product-based businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-sky">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7">

                </path>
              </svg>
            </span>
            {"Real estate and property services"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-peach">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7">

                </path>
              </svg>
            </span>
            {"Education and training institutes"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z">

                </path>
              </svg>
            </span>
            {"Healthcare and professional services"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-lavender">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M3 4H21V16H3ZM12 16V20M7 20H17">

                </path>
              </svg>
            </span>
            {"IT companies and technology businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-lemon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 11L10 9L17 3Q21 0 21 5L15 12L18 20L15 21L10 15L5 18L3 16L6 14Z">

                </path>
              </svg>
            </span>
            {"Travel and hospitality businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-mint-local">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

                </path>
              </svg>
            </span>
            {"Local businesses and service providers"}
          </article>
        </div>
      </section>
      <section className="nr-social-location">
        <div>
          <h2 className="nr-social-heading">
            {"WhatsApp Marketing and "}
            <span className="nr-social-accent">
              {"Business Automation Solutions"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"WhatsApp can support several stages of the customer journey, from initial enquiries to ongoing customer communication."}
          </p>
          <p className="nr-social-copy">
            {"We help businesses select and implement suitable solutions based on their communication requirements."}
          </p>
        </div>
        <div className="wa-list">
          <strong>
            {"With suitable integration and automation, businesses can use WhatsApp to:"}
          </strong>
          <ul>
            <li>
              {"Share product and service information."}
            </li>
            <li>
              {"Send order and appointment updates."}
            </li>
            <li>
              {"Respond to frequently asked questions."}
            </li>
            <li>
              {"Manage customer enquiries."}
            </li>
            <li>
              {"Share promotional messages with opted-in audiences."}
            </li>
            <li>
              {"Connect messaging workflows with supported business applications."}
            </li>
          </ul>
        </div>
      </section>
      <section className="nr-social-consultation">
        <h2 className="nr-social-heading">
          {"Improve Customer Communication with "}
          <span className="nr-social-accent">
            {"WhatsApp Marketing"}
          </span>
        </h2>
        <p className="nr-social-light">
          {"Make business communication more organized with WhatsApp marketing, chatbot development and automation solutions from Kas Webtech Solutions."}
        </p>
        <p className="nr-social-light">
          {"Whether you need WhatsApp API integration, promotional messaging, automated replies or customer support workflows, our team can help you plan the right solution."}
        </p>
        <p className="nr-social-light">
          <strong>
            {"Contact Kaswebtech Solutions today to discuss your WhatsApp marketing requirements."}
          </strong>
        </p>
        <Link className="nr-social-consult" to="/contact-us">
          {"Contact Our Team"}
        </Link>
      </section>
      <FaqSection id="whatsapp-marketing-services-faq" title="Frequently Asked " highlight="Questions" items={whatsAppMarketingFaqs} />
    </div>
  </>
}

const chatTopics = [
  { label: 'Track order', question: 'Where’s my order?', title: 'Out for delivery', answer: 'Your order #1024 is on its way. Expect it today by 6 PM.' },
  { label: 'Delivery', question: 'When can you deliver?', title: 'Delivery options', answer: 'Standard shipping takes 3–5 days. Express delivery takes 1–2 days.' },
  { label: 'Returns', question: 'Can I return an item?', title: 'Start a return', answer: 'Select your order, choose the item and tap “Request a return”.' },
]

function WhatsAppChatDemo() {
  const [activeTopic, setActiveTopic] = useState(0)
  const topic = chatTopics[activeTopic]
  return (
    <div className="kx-chat">
      <div className="kx-chatname">
        <span aria-hidden="true"><svg viewBox="0 0 100 100" aria-hidden="true"><path fill="none" stroke="var(--color-white)" strokeWidth="6" d="M17 85L22 66A35 35 0 1 1 36 80Z"></path><path fill="var(--color-white)" d="M37 30Q40 29 42 32L47 44L42 50Q46 58 57 62L62 56L73 61Q75 62 73 67Q70 75 59 72Q34 64 30 42Q29 34 37 30Z"></path></svg></span>
        <div>Shop assistant<small>Interactive demo</small></div>
      </div>
      <div className="kx-feed">
        <div>Hi! What can I help you with?</div>
        <div id="ask">{topic.question}</div>
        <div id="reply" aria-live="polite" aria-atomic="true"><b>{topic.title}</b>{' '}{topic.answer}</div>
      </div>
      <div className="kx-options">
        <small>Choose a question</small>
        {chatTopics.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={activeTopic === index} onClick={() => setActiveTopic(index)}>{item.label}</button>
        ))}
      </div>
    </div>
  )
}
