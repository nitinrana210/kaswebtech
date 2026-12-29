import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { SwiperSlide } from 'swiper/react'
import { CarouselProvider, ReferenceCarousel, CarouselPagination, useReferenceCarousels } from '../components/ui/ReferenceCarousel.jsx'
import { socialMediaFaqs } from '../data/socialMediaFaqs.js'
import '../styles/pages/social-media-services.css'

export default function SocialMediaPage() {
  return <CarouselProvider><SocialMediaContent /></CarouselProvider>
}

function SocialMediaContent() {
  const { moveCarousel } = useReferenceCarousels()
  return <>
    <div className="nr-social-page">
      <section className="nr-social-hero">
        <div>
          <div className="nr-social-eyebrow">
            {"Social Media Marketing Company in Mohali & Chandigarh"}
          </div>
          <h1 className="nr-social-headline">
            {"Grow Your Business with Professional "}
            <span className="nr-social-accent">
              {"Social Media Marketing Services"}
            </span>
          </h1>
          <p className="nr-social-copy">
            {"Looking for a social media marketing company in Mohali or Chandigarh? Kaswebtech Solutions helps businesses build brand awareness, reach potential customers and generate enquiries through strategic social media marketing."}
          </p>
          <p className="nr-social-copy">
            {"From creative content and social media management to Facebook, Instagram and LinkedIn advertising, we provide marketing solutions tailored to your business goals."}
          </p>
          <div className="nr-social-actions">
            <Link className="nr-social-consult" to="/contact-us">
              {"Get a Free Consultation"}
            </Link>
            <Link className="nr-social-contact" to="/contact-us">
              {"Contact Our Team"}
            </Link>
          </div>
        </div>
        <svg viewBox="0 0 550 550" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="nr-social-phone">
          <defs>
            <linearGradient id="can">
              <stop stopColor="var(--color-marketing-services-surface-28)">

              </stop>
              <stop offset=".25" stopColor="var(--color-marketing-services-surface-29)">

              </stop>
              <stop offset=".65" stopColor="var(--color-marketing-services-surface-30)">

              </stop>
              <stop offset="1" stopColor="var(--color-marketing-services-surface-31)">

              </stop>
            </linearGradient>
            <linearGradient id="sky" x2="1" y2="1">
              <stop stopColor="var(--color-marketing-services-surface-32)">

              </stop>
              <stop offset="1" stopColor="var(--color-marketing-services-surface-33)">

              </stop>
            </linearGradient>
            <filter id="shadow" x="-60%" y="-60%" width="220%" height="240%">
              <feDropShadow dy="12" dx="3" stdDeviation="11" floodColor="var(--color-social-illustration-shadow)" floodOpacity=".21">

              </feDropShadow>
            </filter>
            <g id="fruit">
              <circle r="56" fill="var(--color-marketing-services-surface-34)" stroke="var(--color-marketing-services-surface-35)" strokeWidth="5">

              </circle>
              <circle r="49" fill="var(--color-marketing-services-surface-36)" stroke="var(--color-marketing-services-surface-37)" strokeWidth="5">

              </circle>
              <path transform="rotate(0)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(36)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(72)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(108)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(144)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(180)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(216)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(252)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(288)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
              <path transform="rotate(324)" d="M0 0V49" stroke="var(--color-marketing-services-surface-38)" strokeWidth="3">

              </path>
            </g>
          </defs>
          <circle cx="281" cy="280" r="227" fill="var(--color-marketing-services-surface-39)">

          </circle>
          <ellipse cx="275" cy="277" rx="264" ry="185" transform="rotate(-34 275 277)" stroke="var(--color-marketing-services-surface-40)" strokeDasharray="6 8" strokeWidth="2" fill="none">

          </ellipse>
          <g filter="url(#shadow)" transform="rotate(8 275 275)">
            <rect x="138" y="33" width="278" height="483" rx="42" fill="var(--color-white)" stroke="var(--color-marketing-services-surface-41)" strokeWidth="10">

            </rect>
            <rect x="237" y="45" width="80" height="17" rx="10">

            </rect>
            <circle cx="173" cy="91" r="16" fill="var(--color-marketing-services-surface-42)">

            </circle>
            <text x="199" y="96" fontWeight="bold" fontSize="15">
              {"Citrus Studio"}
            </text>
            <text x="367" y="96">
              {"•••"}
            </text>
            <rect x="149" y="119" width="256" height="305" rx="14" fill="url(#sky)">

            </rect>
            <g fill="var(--color-marketing-services-surface-43)" fontWeight="900" fontSize="54" textAnchor="middle" letterSpacing="-4">
              <text x="276" y="176">
                {"FRESH"}
              </text>
              <text x="276" y="220">
                {"DROPS"}
              </text>
            </g>
            <g transform="translate(279 304) rotate(-22)" filter="url(#shadow)">
              <rect x="-48" y="-94" width="96" height="188" rx="18" fill="url(#can)">

              </rect>
              <rect x="-43" y="-96" width="86" height="7" rx="3" fill="var(--color-marketing-services-surface-44)">

              </rect>
              <rect x="-42" y="89" width="84" height="6" rx="3" fill="var(--color-marketing-services-surface-45)">

              </rect>
              <text y="-17" textAnchor="middle" fill="var(--color-white)" fontSize="46" letterSpacing="-3" fontWeight="bold" fontStyle="italic">
                {"Zest"}
              </text>
              <text y="76" textAnchor="middle" fill="var(--color-white)" fontSize="10" fontWeight="bold">
                {"ORANGE"}
              </text>
            </g>
            <path fill="var(--color-marketing-services-surface-46)" d="M178 461l-11-11a7 7 0 0 1 11-9 7 7 0 0 1 11 9Z">

            </path>
            <path fill="none" stroke="var(--color-social-page-text)" strokeWidth="2.4" d="M202 461l2-6a10 10 0 1 1 5 5zM235 442l21-4-8 22-4-10zM244 450l12-12M367 439h16v22l-8-6-8 6z">

            </path>
            <rect x="168" y="475" width="152" height="6" rx="3" fill="var(--color-marketing-services-surface-47)">

            </rect>
            <rect x="222" y="499" width="103" height="4" rx="2">

            </rect>
          </g>
          <g filter="url(#shadow)">
            <g transform="translate(58 104) rotate(-12)">
              <svg width="80" height="80" viewBox="0 0 48 48">
                <defs>
                  <radialGradient id="heroIG" cx=".18" cy="1" r="1.15">
                    <stop stopColor="var(--color-marketing-services-surface-48)">

                    </stop>
                    <stop offset=".28" stopColor="var(--color-marketing-services-surface-49)">

                    </stop>
                    <stop offset=".61" stopColor="var(--color-marketing-services-surface-50)">

                    </stop>
                    <stop offset=".85" stopColor="var(--color-marketing-services-surface-51)">

                    </stop>
                    <stop offset="1" stopColor="var(--color-marketing-services-surface-52)">

                    </stop>
                  </radialGradient>
                </defs>
                <rect width="48" height="48" rx="12" fill="url(#heroIG)">

                </rect>
                <g stroke="var(--color-white)" fill="none" strokeWidth="3.2">
                  <rect x="8" y="8" width="32" height="32" rx="9">

                  </rect>
                  <circle cx="24" cy="24" r="7.7">

                  </circle>
                </g>
                <circle cx="33.6" cy="14.4" r="2" fill="var(--color-white)">

                </circle>
              </svg>
            </g>
            <g transform="translate(429 112) rotate(10)">
              <svg width="76" height="76" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="24" fill="var(--color-marketing-services-surface-53)">

                </circle>
                <path fill="var(--color-white)" d="M27.7 47.7V30h5.6l1.1-6.4h-6.7v-4.2c0-1.8.9-3.6 3.8-3.6h3.1v-5.5c-5.9-1-14.3-1.4-14.3 9v4.3h-5.8V30h5.8v17.7Q24 48.3 27.7 47.7">

                </path>
              </svg>
            </g>
            <g transform="translate(43 364) rotate(-8)">
              <rect width="146" height="100" rx="19" fill="var(--color-white)">

              </rect>
              <text x="17" y="28" fontSize="15" fontWeight="bold">
                {"Engagement"}
              </text>
              <path d="M18 76L44 58 62 65 89 43 106 53 127 36" stroke="var(--color-marketing-services-surface-54)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" fill="none">

              </path>
            </g>
            <g transform="translate(382 348) rotate(6)">
              <rect width="124" height="54" rx="27" fill="var(--color-white)">

              </rect>
              <circle cx="28" cy="27" r="17" fill="var(--color-marketing-services-surface-55)">

              </circle>
              <path d="M24 19v16l13-8z" fill="var(--color-white)">

              </path>
              <text x="53" y="33" fontSize="17" fontWeight="bold">
                {"Reels"}
              </text>
            </g>
          </g>
        </svg>
      </section>
      <section id="services" className="nr-social-services">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our Social Media "}
            <span className="nr-social-accent">
              {"Marketing Services"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We provide end-to-end social media marketing services to help businesses manage their online presence, connect with their audience and promote their products or services."}
          </p>
        </div>
        <ReferenceCarousel id="social-services" variant="social" className="nr-social-track">
          <SwiperSlide>
            <div className="nr-social-card">
              <div className="nr-social-services-mint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="nr-social-glyph">
                  <path d="M21 3l-6 12-12 6L9 9zM14 10l-4 4">

                  </path>
                </svg>
              </div>
              <h3 className="nr-social-title">
                {"Social Media Strategy & Planning"}
              </h3>
              <p className="nr-social-copy">
                {"We create customized social media strategies based on your business objectives, industry, target audience and marketing requirements. Our planning focuses on the right platforms, content formats and campaign goals."}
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
                {"Social Media Content Creation"}
              </h3>
              <p className="nr-social-copy">
                {"Make your brand stand out with professionally planned social media content. We create engaging graphics, promotional posts, reels, captions and campaign creatives that communicate your brand message."}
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
                {"Social Media Account Management"}
              </h3>
              <p className="nr-social-copy">
                {"Keep your business profiles active and consistent with professional social media management. We handle content calendars, post scheduling, profile updates and ongoing account management."}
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
                {"Facebook & Instagram Advertising"}
              </h3>
              <p className="nr-social-copy">
                {"Reach relevant audiences through targeted Meta advertising campaigns. We help with campaign planning, audience selection, ad creatives, budget management and performance monitoring."}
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
                {"LinkedIn Marketing"}
              </h3>
              <p className="nr-social-copy">
                {"Build your professional brand and connect with potential business clients through LinkedIn marketing. We support business profile management, content planning and B2B audience engagement."}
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
                {"Social Media Engagement"}
              </h3>
              <p className="nr-social-copy">
                {"Build stronger connections with your audience through consistent communication and meaningful interactions. We help manage engagement activities that support customer relationships and brand trust."}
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
                {"Social Media Analytics & Reporting"}
              </h3>
              <p className="nr-social-copy">
                {"Understand how your social media campaigns are performing. We monitor key metrics such as reach, impressions, engagement, clicks and advertising results to identify opportunities for improvement."}
              </p>
            </div>
          </SwiperSlide>
        </ReferenceCarousel>
        <div className="nr-social-controls">
          <button type="button" className="nr-social-arrow" aria-label="Previous service" onClick={() => moveCarousel('social-services', 'previous')}><DirectionIcon angle={180} /></button>
          <CarouselPagination id="social-services" variant="social" />
          <button type="button" className="nr-social-arrow" aria-label="Next service" onClick={() => moveCarousel('social-services', 'next')}><DirectionIcon /></button>
        </div>
      </section>
      <section className="nr-social-platforms">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Social Media Platforms "}
            <span className="nr-social-accent">
              {"We Manage"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We help businesses establish and manage their presence across the platforms most relevant to their customers."}
          </p>
        </div>
        <div className="nr-social-platforms-grid">
          <article className="nr-social-facebook">
            <svg viewBox="0 0 48 48" className="nr-social-logo">
              <circle cx="24" cy="24" r="24" fill="var(--color-marketing-services-surface-53)">

              </circle>
              <path fill="var(--color-white)" d="M27.7 47.7V30h5.6l1.1-6.4h-6.7v-4.2c0-1.8.9-3.6 3.8-3.6h3.1v-5.5c-5.9-1-14.3-1.4-14.3 9v4.3h-5.8V30h5.8v17.7Q24 48.3 27.7 47.7">

              </path>
            </svg>
            <h3 className="nr-social-title">
              {"Facebook Marketing"}
            </h3>
            <p className="nr-social-copy">
              {"Promote your business, build communities and reach potential customers through organic content and paid campaigns."}
            </p>
          </article>
          <article className="nr-social-instagram">
            <svg viewBox="0 0 48 48" className="nr-social-logo">
              <defs>
                <radialGradient id="igColor" cx=".18" cy="1" r="1.15">
                  <stop stopColor="var(--color-marketing-services-surface-48)">

                  </stop>
                  <stop offset=".28" stopColor="var(--color-marketing-services-surface-49)">

                  </stop>
                  <stop offset=".61" stopColor="var(--color-marketing-services-surface-50)">

                  </stop>
                  <stop offset=".85" stopColor="var(--color-marketing-services-surface-51)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-52)">

                  </stop>
                </radialGradient>
              </defs>
              <rect width="48" height="48" rx="12" fill="url(#igColor)">

              </rect>
              <g stroke="var(--color-white)" fill="none" strokeWidth="3.2">
                <rect x="8" y="8" width="32" height="32" rx="9">

                </rect>
                <circle cx="24" cy="24" r="7.7">

                </circle>
              </g>
              <circle cx="33.6" cy="14.4" r="2" fill="var(--color-white)">

              </circle>
            </svg>
            <h3 className="nr-social-title">
              {"Instagram Marketing"}
            </h3>
            <p className="nr-social-copy">
              {"Showcase your products and services through creative posts, reels, stories and targeted advertising."}
            </p>
          </article>
          <article className="nr-social-linkedin">
            <svg viewBox="0 0 48 48" className="nr-social-logo">
              <rect width="48" height="48" rx="4" fill="var(--color-marketing-services-surface-56)">

              </rect>
              <circle cx="10.8" cy="10.6" r="4.2" fill="var(--color-white)">

              </circle>
              <path fill="var(--color-white)" d="M7.2 17.1h7.2V41H7.2zM19 17.1h7v3.3h.1c1-1.9 3.4-3.9 7-3.9 7.5 0 8.8 4.9 8.8 11.3V41h-7.4V29.3c0-2.8 0-6.5-3.9-6.5s-4.4 3-4.4 6.3V41H19z">

              </path>
            </svg>
            <h3 className="nr-social-title">
              {"LinkedIn Marketing"}
            </h3>
            <p className="nr-social-copy">
              {"Strengthen your professional presence, share business insights and connect with relevant B2B audiences."}
            </p>
          </article>
          <article className="nr-social-youtube">
            <svg viewBox="0 0 48 48" className="nr-social-logo">
              <rect y="7" width="48" height="34" rx="8" fill="var(--color-marketing-services-surface-57)">

              </rect>
              <path fill="var(--color-white)" d="M19 16.6L32 24l-13 7.4z">

              </path>
            </svg>
            <h3 className="nr-social-title">
              {"YouTube Marketing"}
            </h3>
            <p className="nr-social-copy">
              {"Use video content to showcase your expertise, communicate your brand message and reach interested viewers."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-reasons">
        <div className="nr-social-lead">
          <h2 className="nr-social-heading">
            {"Why Choose "}
            <span className="nr-social-accent">
              {"Kaswebtech Solutions"}
            </span>
            {" for Social Media Marketing?"}
          </h2>
          <p className="nr-social-copy">
            {"Choosing the right social media marketing agency helps your business maintain a consistent and professional online presence."}
          </p>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 470 326" fontFamily="Arial, sans-serif" fill="var(--color-marketing-services-surface-58)" className="nr-social-calendar">
            <rect width="470" height="326" rx="24" fill="var(--color-surface-lavender)">

            </rect>
            <circle cx="400" cy="42" r="90" fill="var(--color-marketing-services-surface-59)">

            </circle>
            <circle cx="38" cy="307" r="90" fill="var(--color-marketing-services-surface-60)">

            </circle>
            <rect x="39" y="42" width="392" height="258" rx="19" fill="var(--color-marketing-services-surface-61)" opacity=".12">

            </rect>
            <rect x="39" y="32" width="392" height="258" rx="19" fill="var(--color-white)">

            </rect>
            <text x="62" y="69" fontSize="21" fontWeight="bold">
              {"Content calendar"}
            </text>
            <rect x="323" y="48" width="88" height="26" rx="13" fill="var(--color-social-process-mint-surface)">

            </rect>
            <text x="367" y="65" textAnchor="middle" fontWeight="bold" fontSize="12" fill="var(--color-marketing-services-surface-62)">
              {"This week"}
            </text>
            <text x="95" y="106" textAnchor="middle" fontSize="13" fill="var(--color-marketing-services-surface-63)">
              {"Mon"}
            </text>
            <rect x="63" y="119" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-64)">

            </rect>
            <rect x="63" y="193" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-65)">

            </rect>
            <text x="165" y="106" textAnchor="middle" fontSize="13" fill="var(--color-marketing-services-surface-63)">
              {"Tue"}
            </text>
            <rect x="133" y="119" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-65)">

            </rect>
            <rect x="133" y="193" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-66)">

            </rect>
            <text x="235" y="106" textAnchor="middle" fontSize="13" fill="var(--color-marketing-services-surface-63)">
              {"Wed"}
            </text>
            <rect x="203" y="119" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-67)">

            </rect>
            <rect x="203" y="193" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-65)">

            </rect>
            <text x="305" y="106" textAnchor="middle" fontSize="13" fill="var(--color-marketing-services-surface-63)">
              {"Thu"}
            </text>
            <rect x="273" y="119" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-65)">

            </rect>
            <rect x="273" y="193" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-68)">

            </rect>
            <text x="375" y="106" textAnchor="middle" fontSize="13" fill="var(--color-marketing-services-surface-63)">
              {"Fri"}
            </text>
            <rect x="343" y="119" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-69)">

            </rect>
            <rect x="343" y="193" width="64" height="68" rx="8" fill="var(--color-marketing-services-surface-65)">

            </rect>
            <svg x="80" y="138" width="30" height="30" viewBox="0 0 48 48">
              <defs>
                <radialGradient id="ig80" cx=".18" cy="1" r="1.15">
                  <stop stopColor="var(--color-marketing-services-surface-48)">

                  </stop>
                  <stop offset=".28" stopColor="var(--color-marketing-services-surface-49)">

                  </stop>
                  <stop offset=".61" stopColor="var(--color-marketing-services-surface-50)">

                  </stop>
                  <stop offset=".85" stopColor="var(--color-marketing-services-surface-51)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-52)">

                  </stop>
                </radialGradient>
              </defs>
              <rect width="48" height="48" rx="12" fill="url(#ig80)">

              </rect>
              <g stroke="var(--color-white)" fill="none" strokeWidth="3.2">
                <rect x="8" y="8" width="32" height="32" rx="9">

                </rect>
                <circle cx="24" cy="24" r="7.7">

                </circle>
              </g>
              <circle cx="33.6" cy="14.4" r="2" fill="var(--color-white)">

              </circle>
            </svg>
            <svg x="220" y="138" width="30" height="30" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="24" fill="var(--color-marketing-services-surface-53)">

              </circle>
              <path fill="var(--color-white)" d="M27.7 47.7V30h5.6l1.1-6.4h-6.7v-4.2c0-1.8.9-3.6 3.8-3.6h3.1v-5.5c-5.9-1-14.3-1.4-14.3 9v4.3h-5.8V30h5.8v17.7Q24 48.3 27.7 47.7">

              </path>
            </svg>
            <svg x="358" y="135" width="36" height="36" viewBox="0 0 48 48">
              <rect y="7" width="48" height="34" rx="8" fill="var(--color-marketing-services-surface-57)">

              </rect>
              <path fill="var(--color-white)" d="M19 16.6L32 24l-13 7.4z">

              </path>
            </svg>
            <svg x="150" y="212" width="30" height="30" viewBox="0 0 48 48">
              <rect width="48" height="48" rx="4" fill="var(--color-marketing-services-surface-56)">

              </rect>
              <circle cx="10.8" cy="10.6" r="4.2" fill="var(--color-white)">

              </circle>
              <path fill="var(--color-white)" d="M7.2 17.1h7.2V41H7.2zM19 17.1h7v3.3h.1c1-1.9 3.4-3.9 7-3.9 7.5 0 8.8 4.9 8.8 11.3V41h-7.4V29.3c0-2.8 0-6.5-3.9-6.5s-4.4 3-4.4 6.3V41H19z">

              </path>
            </svg>
            <path fill="none" stroke="var(--color-marketing-services-surface-70)" strokeWidth="4" strokeLinejoin="round" d="M289 226l11 11 21-23">

            </path>
          </svg>
          <p className="nr-social-copy">
            {"Our goal is to help your business communicate effectively, reach relevant audiences and build a stronger digital presence."}
          </p>
        </div>
        <div aria-label="At Kaswebtech Solutions, we focus on" className="nr-social-reasons-grid">
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Customized Marketing Strategies"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Plans developed around your business and audience."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Creative Content"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Professionally planned graphics, posts and promotional content."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Platform-Specific Marketing"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Content and campaigns suited to each social network."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Advertising Management"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Campaign planning, targeting and performance monitoring."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Consistent Account Management"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Organized content calendars and publishing schedules."}
            </p>
          </article>
          <article className="nr-social-benefit">
            <h3 className="nr-social-benefit-title">
              {"Performance-Based Improvements"}
            </h3>
            <p className="nr-social-benefit-copy">
              {"Regular analysis to identify opportunities for optimization."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-process">
        <div className="nr-social-intro">
          <h2 className="nr-social-heading">
            {"Our Social Media "}
            <span className="nr-social-accent">
              {"Marketing Process"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"We follow a structured approach to plan, manage and improve your social media marketing activities."}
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
              {"Business Research"}
            </h3>
            <p className="nr-social-copy">
              {"We understand your business, industry, competitors, target audience and marketing objectives."}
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
              {"Strategy Development"}
            </h3>
            <p className="nr-social-copy">
              {"We select suitable platforms, define campaign goals and prepare a social media content strategy."}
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
              {"Content Creation"}
            </h3>
            <p className="nr-social-copy">
              {"Our team prepares social media graphics, captions, reels and promotional creatives according to your brand identity."}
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
              {"Publishing & Campaign Management"}
            </h3>
            <p className="nr-social-copy">
              {"We manage scheduled content and execute advertising campaigns according to the agreed marketing plan."}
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
              {"Monitoring & Reporting"}
            </h3>
            <p className="nr-social-copy">
              {"We track engagement, reach, clicks and advertising performance."}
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
              {"Continuous Optimization"}
            </h3>
            <p className="nr-social-copy">
              {"We use campaign insights to improve content planning, audience targeting and marketing performance."}
            </p>
          </article>
        </div>
      </section>
      <section className="nr-social-industries">
        <div className="nr-social-lead">
          <h2 className="nr-social-heading">
            {"Social Media Marketing for "}
            <span className="nr-social-accent">
              {"Different Industries"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Our social media marketing services can be tailored to businesses across different industries, including:"}
          </p>
          <p className="nr-social-copy">
            {"We adapt the content, platforms and campaign strategy to your business requirements and target customers."}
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
                <path d="M8 14C10 7 15 3 21 3c0 6-4 11-11 13zM10 9H6l-3 4 5 1M15 14v4l-4 3-1-5M6 17l-3 4M17 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0">

                </path>
              </svg>
            </span>
            {"Startups and small businesses"}
          </article>
          <article className="nr-social-industry">
            <span className="nr-social-industries-lemon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-social-glyph">
                <path d="M2 4h20v13H2zM8 21h8M12 17v4M9 8l-3 3 3 3m6-6 3 3-3 3">

                </path>
              </svg>
            </span>
            {"B2B and IT companies"}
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
        <div className="nr-social-place">
          <div className="nr-social-pin">
            <svg width="44" height="52" viewBox="0 0 44 52" className="nr-social-marker">
              <path fill="var(--color-footer-ai-link-hover-border)" d="M22 52Q2 32 2 21a20 20 0 1 1 40 0Q42 32 22 52">

              </path>
              <circle cx="22" cy="21" r="8" fill="var(--color-white)">

              </circle>
            </svg>
            <h3 className="nr-social-title">
              {"Kaswebtech Solutions"}
            </h3>
            {"Phase 8, Industrial Area"}
            <br />
            {"Mohali, Punjab"}
          </div>
        </div>
        <div>
          <h2 className="nr-social-heading">
            {"Social Media Marketing Services in "}
            <span className="nr-social-accent">
              {"Mohali & Chandigarh"}
            </span>
          </h2>
          <p className="nr-social-copy">
            {"Kaswebtech Solutions is based in Phase 8, Industrial Area, Mohali, Punjab. We provide social media marketing and digital marketing support to businesses in Mohali, Chandigarh and other locations."}
          </p>
          <p className="nr-social-copy">
            {"Whether you want to improve your Instagram presence, manage your Facebook business page, promote your services on LinkedIn or run paid social media campaigns, our team can help plan a suitable marketing approach."}
          </p>
          <b>
            {"Looking for a social media marketing agency in Mohali or Chandigarh? "}
            <Link className="w-inline-block" to="/contact-us">
              <u>
                {"Let's discuss your project."}
              </u>
            </Link>
          </b>
        </div>
      </section>
      <section className="nr-social-consultation">
        <h2 className="nr-social-heading">
          {"Let's Build Your Brand on "}
          <span className="nr-social-accent">
            {"Social Media"}
          </span>
        </h2>
        <p className="nr-social-light">
          {"Ready to strengthen your online presence and connect with more potential customers? Partner with Kaswebtech Solutions for strategic social media marketing tailored to your business."}
        </p>
        <p className="nr-social-light">
          {"Contact our team today to discuss your social media marketing requirements."}
        </p>
        <Link className="nr-social-consult" to="/contact-us">
          {"Get a Free Consultation"}
        </Link>
      </section>
      <FaqSection id="social-media-services-faq" title="Frequently Asked " highlight="Questions" items={socialMediaFaqs} />
    </div>
  </>
}
