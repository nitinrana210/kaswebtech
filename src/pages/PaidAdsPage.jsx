import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { SwiperSlide } from 'swiper/react'
import { CarouselProvider, ReferenceCarousel, CarouselPagination, useReferenceCarousels } from '../components/ui/ReferenceCarousel.jsx'
import { paidAdsFaqs } from '../data/paidAdsFaqs.js'
import '../styles/pages/paid-ads-google-meta.css'

function PaidAdsBenefitIcon({ children, tone }) {
  return <svg className={`pa-benefit-icon pa-benefit-icon--${tone}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {children}
  </svg>
}

export default function PaidAdsPage() {
  return <CarouselProvider><PaidAdsContent /></CarouselProvider>
}

function PaidAdsContent() {
  const { moveCarousel } = useReferenceCarousels()
  return <>
    <div className="nr-social-page">
      <section className="nr-social-hero">
        <div>
          <div className="nr-social-eyebrow">
            {"Google Ads & Meta Ads Agency in Mohali and Chandigarh"}
          </div>
          <h1 className="nr-social-headline">
            {"Generate More Leads and Sales with "}
            <span className="nr-social-accent">
              {"Strategic Paid Advertising"}
            </span>
          </h1>
          <p className="nr-social-copy">
            {"Looking for Google Ads or Meta Ads management services in Mohali or Chandigarh? Kas Webtech Solutions helps businesses reach potential customers through targeted paid advertising campaigns on Google, Facebook and Instagram."}
          </p>
          <p className="nr-social-copy">
            {"We manage the complete advertising process, from campaign planning and audience targeting to ad creatives, conversion tracking and performance optimization. Our goal is to help your business attract relevant traffic, generate enquiries and make better use of its advertising budget."}
          </p>
          <strong className="pa-support">
            {"Get Professional Paid Advertising Support"}
          </strong>
          <div className="nr-social-actions">
            <Link className="nr-social-consult" to="/contact-us#k3-full-name">
              {"Get a Consultation"}
            </Link>
            <Link className="nr-social-contact" to="/contact-us">
              {"Contact Our Team"}
            </Link>
          </div>
        </div>
        <div className="pa-illustration">
          <svg className="pa-art" viewBox="0 0 560 510" role="img" aria-label="Google Ads and Meta Ads targeting illustration" xmlns="http://www.w3.org/2000/svg">
            {"\n"}
            <defs>
              {"\n"}
              <linearGradient id="orange" x2=".4" y2="1">
                <stop stopColor="var(--color-paid-ads-surface)">

                </stop>
                <stop offset=".48" stopColor="var(--color-paid-ads-surface-2)">

                </stop>
                <stop offset="1" stopColor="var(--color-paid-ads-surface-3)">

                </stop>
              </linearGradient>
              {"\n"}
              <linearGradient id="edge" x2="0" y2="1">
                <stop stopColor="var(--color-paid-ads-surface-4)">

                </stop>
                <stop offset=".7" stopColor="var(--color-paid-ads-surface-5)">

                </stop>
                <stop offset="1" stopColor="var(--color-paid-ads-surface-6)">

                </stop>
              </linearGradient>
              {"\n"}
              <linearGradient id="blue" x2="1" y2="1">
                <stop stopColor="var(--color-paid-ads-surface-7)">

                </stop>
                <stop offset="1" stopColor="var(--color-paid-ads-surface-8)">

                </stop>
              </linearGradient>
              {"\n"}
              <filter id="shadow" x="-60%" y="-60%" width="220%" height="240%">
                <feDropShadow dx="0" dy="13" stdDeviation="12" floodColor="var(--color-paid-ads-surface-9)" floodOpacity=".17">

                </feDropShadow>
              </filter>
              {"\n"}
              <g id="google">
                <path d="M10 44L29 10" stroke="var(--color-paid-ads-surface-10)" strokeWidth="17" strokeLinecap="round">

                </path>
                <path d="M29 10L49 44" stroke="var(--color-logo-google-blue)" strokeWidth="17" strokeLinecap="round">

                </path>
                <circle cx="10" cy="44" r="8.6" fill="var(--color-logo-google-green)">

                </circle>
              </g>
              {"\n"}
              <g id="meta">
                <path d="M31 27C23 13 19 9 14 10C4 11 -4 43 7 44C20 48 28 10 42 10C56 10 62 44 51 44C44 44 40 40 31 27Z" fill="none" stroke="var(--color-paid-ads-surface-11)" strokeWidth="6.5">

                </path>
              </g>
              {"\n"}
            </defs>
            {"\n"}
            <circle cx="279" cy="258" r="212" fill="var(--color-paid-ads-surface-12)">

            </circle>
            <circle cx="279" cy="258" r="235" stroke="var(--color-paid-ads-surface-13)" strokeWidth="1.5" strokeDasharray="4 8" fill="none">

            </circle>
            {"\n"}
            <path d="M37 285q28 0 28-28q0 28 28 28q-28 0-28 28q0-28-28-28M448 335q20 0 20-20q0 20 20 20q-20 0-20 20q0-20-20-20" fill="var(--color-paid-ads-surface-14)">

            </path>
            {"\n"}
            <g filter="url(#shadow)">
              <g transform="translate(270 256) rotate(-16) scale(.9 1)">
                {"\n"}
                <circle cx="-17" r="170" fill="url(#edge)">

                </circle>
                <circle r="170" fill="url(#orange)" stroke="var(--color-paid-ads-surface-15)" strokeWidth="3">

                </circle>
                {"\n"}
                <circle r="134" fill="var(--color-paid-ads-surface-16)">

                </circle>
                <circle r="99" fill="url(#orange)">

                </circle>
                <circle r="64" fill="var(--color-white)">

                </circle>
                <circle r="31" fill="url(#orange)">

                </circle>
                {"\n"}
              </g>
            </g>
            {"\n"}
            <g transform="translate(270 256) rotate(-39)" filter="url(#shadow)">
              {"\n"}
              <path d="M0 0L50 -22L44 0L50 22Z" fill="var(--color-paid-ads-surface-17)">

              </path>
              {"\n"}
              <rect x="32" y="-8" width="250" height="16" rx="8" fill="url(#blue)">

              </rect>
              <path d="M210 -6L249 -45H304L265 -6Z" fill="var(--color-paid-ads-surface-18)">

              </path>
              <path d="M210 6L249 45H304L265 6Z" fill="var(--color-paid-ads-surface-19)">

              </path>
              {"\n"}
              <path d="M49 -5H278" stroke="var(--color-paid-ads-surface-20)" strokeWidth="3">

              </path>
            </g>
            {"\n"}
            <g fontFamily="Helvetica,Arial,sans-serif" fontWeight="700" fontSize="22" fill="var(--color-paid-ads-surface-21)">
              {"\n"}
              <g transform="translate(24 83) rotate(-7)" filter="url(#shadow)">
                <rect width="212" height="74" rx="20" fill="var(--color-white)">

                </rect>
                <use href="#google" transform="translate(16 16) scale(.76)">

                </use>
                <text x="74" y="45">
                  {"Google Ads"}
                </text>
              </g>
              {"\n"}
              <g transform="translate(314 362) rotate(6)" filter="url(#shadow)">
                <rect width="196" height="74" rx="20" fill="var(--color-white)">

                </rect>
                <use href="#meta" transform="translate(16 15) scale(.83)">

                </use>
                <text x="77" y="45">
                  {"Meta Ads"}
                </text>
              </g>
              {"\n"}
            </g>
            {"\n"}
            <g transform="translate(54 366) rotate(-9)" filter="url(#shadow)">
              <rect width="130" height="94" rx="18" fill="var(--color-paid-ads-surface-22)">

              </rect>
              <path d="M23 71V59M50 71V48M77 71V55M104 71V35" stroke="var(--color-paid-ads-surface-23)" strokeWidth="10" strokeLinecap="round">

              </path>
              <path d="M20 45L49 29L75 38L106 14M91 14H106V28" fill="none" stroke="var(--color-paid-ads-surface-24)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">

              </path>
            </g>
            {"\n"}
          </svg>
          {"\n"}
        </div>
      </section>
      <section id="services" className="nr-social-services">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our Paid "}
            <span className="nr-social-accent">
              {"Advertising Services"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We provide Google Ads and Meta Ads management services tailored to your business, target audience, industry and advertising goals."}
          </p>
        </div>
        <ReferenceCarousel id="paid-services" variant="social" className="nr-social-track">
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-mint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M21 3l-6 12-12 6L9 9zM14 10l-4 4">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Google Ads Management"}
              </h3>
              <p className="nr-social-copy">
                {"Reach people actively searching for your products or services through targeted Google advertising campaigns. We help plan, set up and manage Search, Display and YouTube campaigns based on your business objectives."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-rose">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M3 16L16 3l5 5L8 21H3zM13 6l5 5M13 21h8">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Facebook & Instagram Ads Management"}
              </h3>
              <p className="nr-social-copy">
                {"Promote your products and services through targeted advertising on Facebook and Instagram. We create campaigns designed to increase brand awareness, attract potential customers and generate sales opportunities."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-sky">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M3 5h18v16H3zM7 3v5M17 3v5M3 11h18M9 16l2 2 4-4">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"PPC Campaign Strategy & Planning"}
              </h3>
              <p className="nr-social-copy">
                {"Every successful advertising campaign starts with a clear strategy. We research your target audience, competitors, keywords and business goals to plan campaigns that align with your marketing requirements."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-peach">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M3 9h6l11-5v16L9 15H3zM9 9v6M5 15l2 6h4l-2-6">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Ad Creative Design & Copywriting"}
              </h3>
              <p className="nr-social-copy">
                {"Get professionally planned advertising creatives and persuasive ad copy that communicate your offers clearly. We create promotional graphics, headlines, descriptions and campaign messages suited to different advertising platforms."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M2 7h20v14H2zM8 7V3h8v4M2 11l10 3 10-3M12 13v3">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Audience Research & Targeting"}
              </h3>
              <p className="nr-social-copy">
                {"Reach relevant audiences through keyword targeting, demographics, interests, locations and other available advertising options. We structure targeting according to your products, services and ideal customers."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-lavender">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h6">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Conversion Tracking & Campaign Optimization"}
              </h3>
              <p className="nr-social-copy">
                {"Understand how your advertising campaigns perform through relevant conversion tracking and performance analysis. We monitor campaign results and make improvements to targeting, ads and budgets based on available data."}
              </p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-lemon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M3 3v18h18M7 15l5-6 4 3 5-8M16 4h5v5">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Remarketing & Retargeting Campaigns"}
              </h3>
              <p className="nr-social-copy">
                {"Reconnect with eligible people who have previously visited your website or interacted with your business. Remarketing campaigns help bring interested audiences back to your products and services."}
              </p>
            </div>
          </SwiperSlide>
        </ReferenceCarousel>
        <div className="nr-social-controls">
          <button type="button" className="nr-social-arrow" aria-label="Previous service" onClick={() => moveCarousel('paid-services', 'previous')}><DirectionIcon angle={180} /></button>
          <CarouselPagination id="paid-services" variant="social" />
          <button type="button" className="nr-social-arrow" aria-label="Next service" onClick={() => moveCarousel('paid-services', 'next')}><DirectionIcon /></button>
        </div>
      </section>
      <section className="nr-social-platforms">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Advertising Platforms "}
            <span className="nr-social-accent">
              {"We Work With"}
            </span>
          </h2>
        </div>
        <div className="pa-platforms">
          <article>
            <svg viewBox="0 0 60 55" width="54" height="50">
              <use href="#google">

              </use>
            </svg>
            <h3>
              {"Google Ads"}
            </h3>
            <p>
              {"Reach customers when they search for products and services related to your business."}
            </p>
            <b>
              {"Our Google Ads services include:"}
            </b>
            <ul>
              <li>
                {"Google Search Ads"}
              </li>
              <li>
                {"Google Display Ads"}
              </li>
              <li>
                {"YouTube Advertising"}
              </li>
              <li>
                {"Keyword Research"}
              </li>
              <li>
                {"PPC Campaign Management"}
              </li>
              <li>
                {"Conversion Tracking"}
              </li>
            </ul>
          </article>
          <article>
            <svg viewBox="0 0 60 55" width="54" height="50">
              <use href="#meta">

              </use>
            </svg>
            <h3>
              {"Meta Ads – Facebook & Instagram"}
            </h3>
            <p>
              {"Connect with potential customers through engaging advertising campaigns across Meta platforms."}
            </p>
            <b>
              {"Our Meta advertising services include:"}
            </b>
            <ul>
              <li>
                {"Facebook Ads"}
              </li>
              <li>
                {"Instagram Ads"}
              </li>
              <li>
                {"Lead Generation Campaigns"}
              </li>
              <li>
                {"Website Traffic Campaigns"}
              </li>
              <li>
                {"Sales and Conversion Campaigns"}
              </li>
              <li>
                {"Remarketing Campaigns"}
              </li>
            </ul>
          </article>
        </div>
      </section>
      <section className="nr-social-reasons" aria-labelledby="paid-advertising-benefits-heading">
        <div className="nr-social-lead">
          <h2 id="paid-advertising-benefits-heading" className="nr-social-heading">
            {"Why Choose Kas Webtech Solutions for "}
            <span className="nr-social-accent">
              {"Paid Advertising?"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Choosing the right advertising partner can make a difference in how effectively your marketing budget is used."}
          </p>
          <p className="nr-social-copy">
            {"We combine advertising strategy, creative execution and performance analysis to help businesses make informed marketing decisions."}
          </p>
          <strong className="pa-reasons-caption">
            {"At Kas Webtech Solutions, we focus on"}
          </strong>
        </div>
        <div className="nr-social-reasons-grid">
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="mint">
              <path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3" />
              <rect x="9" y="2" width="6" height="4" rx="1" />
              <path d="M8 11h8m-8 4h8m-8 4h4" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Customized Campaign Strategies"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Advertising plans based on your business goals and audience."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="blue">
              <circle cx="11" cy="13" r="8" />
              <circle cx="11" cy="13" r="4" />
              <path d="m11 13 10-10m-5 0h5v5" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Targeted Advertising"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Reach relevant users through suitable targeting options."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="pink">
              <path d="m16 3 5 5L9 20H4v-5L16 3Zm-3 3 5 5M3 23h18" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Creative Ad Development"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Professional visuals and compelling advertising copy."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="peach">
              <path d="m3 3 7 17 3-7 7-3L3 3Zm12 12 6 6M17 2v3m3 2h3" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Conversion Tracking"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Monitor important actions and campaign performance."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="violet">
              <path d="M3 7h10m4 0h4M3 17h4m4 0h10" />
              <circle cx="15" cy="7" r="2" />
              <circle cx="9" cy="17" r="2" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Ongoing Optimization"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Improve campaigns using performance insights."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <PaidAdsBenefitIcon tone="gold">
              <path d="M14 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-7-7Zm0 0v7h7M8 17v-3m4 3v-5m4 5v-2" />
            </PaidAdsBenefitIcon>
            <h3 className="nr-social-benefit-title">
              {"Transparent Reporting"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Understand campaign activity, results and areas for improvement."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-process">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our Paid Advertising "}
            <span className="nr-social-accent">
              {"Process"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We follow a structured process to plan, launch and manage your advertising campaigns."}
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
              {"01. Business & Campaign Analysis"}
            </h3>
            <p className="nr-social-copy">
              {"We understand your business, products, services, competitors, target customers and advertising objectives."}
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
              {"02. Advertising Strategy"}
            </h3>
            <p className="nr-social-copy">
              {"We select suitable platforms, campaign types, targeting options and budget allocation based on your requirements."}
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
              {"03. Campaign Setup"}
            </h3>
            <p className="nr-social-copy">
              {"We configure advertising campaigns, prepare ad groups or audience segments, and organize campaign settings."}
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
              {"04. Ad Creative & Copy Development"}
            </h3>
            <p className="nr-social-copy">
              {"We create advertising visuals, headlines and descriptions designed for your target audience."}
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
              {"05. Campaign Launch & Monitoring"}
            </h3>
            <p className="nr-social-copy">
              {"We launch campaigns and monitor their delivery, engagement, clicks and conversions."}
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
              {"06. Performance Optimization"}
            </h3>
            <p className="nr-social-copy">
              {"We review campaign data and make adjustments to targeting, creative assets and budgets to improve performance."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-industries">
        <div className="nr-social-lead">
          <h2 className="nr-social-heading">
            {"Paid Advertising for "}
            <span className="nr-social-accent">
              {"Different Business Types"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Our Google and Meta advertising services can support businesses across different industries, including:"}
          </p>
          <p className="nr-social-copy">
            {"We tailor campaign objectives, audience targeting and advertising messages to your business model and customer acquisition goals."}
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
            {"Retail and local businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-sky">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7">

                </path>
              </svg>
            </span>
            {"Real estate and property businesses"}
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
                <path d="M8 14C10 7 15 3 21 3c0 6-4 11-11 13zM10 9H6l-3 4 5 1M15 14v4l-4 3-1-5M6 17l-3 4M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0">

                </path>
              </svg>
            </span>
            {"Startups and growing companies"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-lemon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 4h20v13H2zM8 21h8M12 17v4M9 8l-3 3 3 3m6-6 3 3-3 3">

                </path>
              </svg>
            </span>
            {"IT companies and technology businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-mint-local">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

                </path>
              </svg>
            </span>
            {"B2B service providers"}
          </article>
        </div>
      </section>
      <section className="nr-social-location">
        <div className="nr-social-place">
          <div className="nr-social-pin">
            <svg width="44" height="52" viewBox="0 0 44 52" className="nr-social-marker">
              <path fill="var(--color-footer-ai-link-hover-border)" d="M22 52Q2 32 2 21a20 20 0 1 1 40 0Q42 32 22 52">

              </path>
              <circle cx="22" cy="21" r="8" fill="var(--color-white)">

              </circle>
            </svg>
            <h3 className="nr-social-title">
              {"Kas Webtech Solutions"}
            </h3>
            {"Phase 8, Industrial Area"}
            <br />
            {"Mohali, Punjab"}
          </div>
        </div>
        <div>
          <h2 className="nr-social-heading">
            {"Google Ads & Meta Ads Services in "}
            <span className="nr-social-accent">
              {"Mohali and Chandigarh"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Kas Webtech Solutions is based in Phase 8, Industrial Area, Mohali, Punjab. We help businesses in Mohali, Chandigarh and other locations plan and manage paid advertising campaigns."}
          </p>
          <p className="nr-social-copy">
            {"Whether you want more website visitors through Google Search Ads, generate enquiries through Facebook and Instagram, or promote your online store through conversion-focused campaigns, our team can help you develop a suitable advertising strategy."}
          </p>
          <b>
            {"Looking for a Google Ads or Meta Ads agency in Mohali? "}
            <Link className="w-inline-block" to="/contact-us">
              <u>
                {"Let's discuss your advertising goals."}
              </u>
            </Link>
          </b>
        </div>
      </section>
      <section className="nr-social-consultation">
        <h2 className="nr-social-heading">
          {"Ready to Grow Your Business with "}
          <span className="nr-social-accent">
            {"Paid Advertising?"}
          </span>
        </h2>
        <p className="nr-social-light">
          {"Reach potential customers, promote your services and create more opportunities through professionally managed Google and Meta advertising campaigns."}
        </p>
        <p className="nr-social-light">
          {"Partner with Kas Webtech Solutions to plan and manage advertising strategies aligned with your business goals."}
        </p>
        <p className="nr-social-light">
          {"Contact our team today to discuss your paid advertising requirements."}
        </p>
        <Link className="nr-social-consult" to="/contact-us">
          {"Contact Our Team"}
        </Link>
      </section>
      <FaqSection id="paid-ads-google-meta-faq" title="Frequently Asked " highlight="Questions" items={paidAdsFaqs} />
    </div>
  </>
}
