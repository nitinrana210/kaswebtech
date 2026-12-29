import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import ServiceFlipCard from '../components/ui/ServiceFlipCard.jsx'
import { digitalMarketingFaqs } from '../data/digitalMarketingFaqs.js'
import '../styles/pages/digital-marketing.css'

export default function DigitalMarketingPage() {
  return <>
    <div className="nr-digital-sunrise">
      <section className="nr-digital-hero">
        <div className="nr-digital-column">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"Digital Marketing Services"}
          </div>
          <h1 className="nr-digital-title">
            {"Grow Your Business with Strategic "}
            <span className="nr-digital-accent">
              {"Digital Marketing Services"}
            </span>
          </h1>
          <p className="nr-digital-copy">
            {"Looking for a digital marketing company in Mohali or Chandigarh to attract more customers and strengthen your online presence? Kaswebtech Solutions provides digital marketing services that help businesses improve search visibility, reach relevant audiences, generate enquiries and build brand awareness."}
            <br />
            {"‍"}
            <strong>
              {"Our goal is to help your business become easier to discover, more engaging to customers and better positioned to generate online opportunities."}
            </strong>
          </p>
          <div className="nr-digital-actions">
            <a href="#consult" className="nr-digital-btn w-inline-block">
              {"Get a Digital Marketing Consultation"}
              <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M5 19L19 5M5 5H19V19">

                </path>
              </svg>
            </a>
            <a href="#services" className="nr-digital-ghost w-inline-block">
              {"Explore Our Services"}
              <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                <path d="M5 19L19 5M5 5H19V19">

                </path>
              </svg>
            </a>
          </div>
        </div>
        <div className="nr-digital-illustration">
          <div className="code-embed w-embed">
            <svg className="nr-digital-art" style={{"display": "block", "width": "80%", "height": "80%", "overflow": "visible"}} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 560 505" role="img" aria-label="Illustration of search visibility, campaign analytics and engagement">
              {"\n"}
              <defs>
                <linearGradient id="a" x2="0.7" y2="1">
                  <stop stopColor="var(--color-marketing-services-surface)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-2)">

                  </stop>
                </linearGradient>
                <linearGradient id="b" x2=".2" y2="1">
                  <stop stopColor="var(--color-marketing-services-surface-3)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-4)">

                  </stop>
                </linearGradient>
                <linearGradient id="c" x2=".2" y2="1">
                  <stop stopColor="var(--color-marketing-services-surface-5)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-6)">

                  </stop>
                </linearGradient>
                <linearGradient id="fade" x2="0" y2="1">
                  <stop stopColor="var(--color-marketing-services-surface-7)" stopOpacity=".45">

                  </stop>
                  <stop offset="1" stopColor="var(--color-marketing-services-surface-8)" stopOpacity=".12">

                  </stop>
                </linearGradient>
                <filter id="shadow" x="-60%" y="-60%" width="230%" height="240%">
                  <feDropShadow dx="1" dy="12" stdDeviation="13" floodColor="var(--color-digital-illustration-shadow)" floodOpacity=".16">

                  </feDropShadow>
                </filter>
              </defs>
              {"\n"}
              <circle cx="290" cy="253" r="224" fill="url(#a)">

              </circle>
              <circle cx="290" cy="253" r="244" stroke="var(--color-marketing-services-surface-9)" strokeWidth="1.5" strokeDasharray="5 9" fill="none">

              </circle>
              {"\n"}
              <g transform="rotate(-5 282 250)" filter="url(#shadow)">
                {"\n"}
                <rect x="56" y="100" width="442" height="303" rx="26" fill="var(--color-marketing-services-surface-10)">

                </rect>
                <rect x="56" y="93" width="442" height="303" rx="26" fill="var(--color-white)">

                </rect>
                {"\n"}
                <circle cx="86" cy="118" r="5" fill="var(--color-marketing-services-surface-11)">

                </circle>
                <circle cx="102" cy="118" r="5" fill="var(--color-marketing-services-surface-12)">

                </circle>
                <circle cx="118" cy="118" r="5" fill="var(--color-marketing-services-surface-13)">

                </circle>
                {"\n"}
                <rect x="160" y="111" width="217" height="14" rx="7" fill="var(--color-marketing-services-surface-14)">

                </rect>
                {"\n"}
                <path d="M57 140h440M88 224h380M88 263h380M88 302h380M88 341h380" stroke="var(--color-marketing-services-surface-15)">

                </path>
                {"\n"}
                <text x="85" y="184" fontSize="23" fontWeight="700" fill="var(--color-ink-heading)">
                  {"Campaign overview"}
                </text>
                {"\n"}
                <path d="M88 326Q120 320 153 289T220 281T290 253T354 239T451 184V341H88Z" fill="url(#fade)">

                </path>
                {"\n"}
                <path d="M88 326Q120 320 153 289T220 281T290 253T354 239T451 184M423 185L451 184L450 212" stroke="var(--color-marketing-services-surface-16)" strokeWidth="7" fill="none">

                </path>
                {"\n"}
                <g fill="var(--color-white)" stroke="var(--color-marketing-services-surface-16)" strokeWidth="4">
                  <circle cx="153" cy="289" r="7">

                  </circle>
                  <circle cx="290" cy="253" r="7">

                  </circle>
                  <circle cx="354" cy="239" r="7">

                  </circle>
                </g>
                {"\n"}
                <g fontSize="12" fill="var(--color-marketing-services-surface-17)">
                  <text x="88" y="369">
                    {"Mon"}
                  </text>
                  <text x="189" y="369">
                    {"Wed"}
                  </text>
                  <text x="290" y="369">
                    {"Fri"}
                  </text>
                  <text x="392" y="369">
                    {"Sun"}
                  </text>
                </g>
              </g>
              {"\n"}
              <g transform="rotate(6 260 85)" filter="url(#shadow)">
                <rect x="138" y="43" width="306" height="61" rx="31" fill="var(--color-white)">

                </rect>
                <circle cx="171" cy="72" r="10" fill="none" stroke="var(--color-marketing-services-surface-18)" strokeWidth="3">

                </circle>
                <path d="M179 80l8 8" stroke="var(--color-marketing-services-surface-18)" strokeWidth="3">

                </path>
                <text x="201" y="80" fontWeight="600" fontSize="17" fill="var(--color-marketing-services-surface-19)">
                  {"Digital marketing"}
                </text>
                <circle cx="414" cy="73" r="21" fill="var(--color-accent)">

                </circle>
                <path d="M404 73h19m-7-7 7 7-7 7" fill="none" stroke="var(--color-white)" strokeWidth="3">

                </path>
              </g>
              {"\n"}
              <g transform="translate(435 287) rotate(9)" filter="url(#shadow)">
                <rect width="119" height="120" rx="26" fill="var(--color-white)">

                </rect>
                <circle cx="59" cy="60" r="35" fill="none" stroke="var(--color-marketing-services-surface-20)" strokeWidth="17">

                </circle>
                <circle cx="59" cy="60" r="35" fill="none" stroke="var(--color-marketing-services-surface-21)" strokeWidth="17" strokeDasharray="116 220">

                </circle>
                <circle cx="59" cy="60" r="35" fill="none" stroke="var(--color-marketing-services-surface-22)" strokeWidth="17" strokeDasharray="48 220" transform="rotate(-93 59 60)">

                </circle>
              </g>
              {"\n"}
              <g transform="translate(12 200) rotate(-12)" filter="url(#shadow)">
                <rect width="82" height="82" rx="24" fill="url(#b)">

                </rect>
                <path d="M41 63C-7 33 28 8 41 30C55 8 88 33 41 63" fill="var(--color-white)">

                </path>
              </g>
              {"\n"}
              <g transform="translate(82 369) rotate(7)" filter="url(#shadow)">
                <rect width="192" height="87" rx="21" fill="var(--color-marketing-services-surface-23)">

                </rect>
                <g fill="var(--color-marketing-services-surface-24)">
                  <rect x="20" y="44" width="9" height="22" rx="4">

                  </rect>
                  <rect x="34" y="32" width="9" height="34" rx="4">

                  </rect>
                  <rect x="48" y="21" width="9" height="45" rx="4">

                  </rect>
                </g>
                <text x="73" y="39" fill="var(--color-white)" fontSize="17" fontWeight="700">
                  {"Organic"}
                </text>
                <text x="73" y="59" fill="var(--color-marketing-services-surface-25)" fontSize="16">
                  {"search"}
                </text>
              </g>
              {"\n"}
              <path d="M349 292l89 44-40 9 22 42-21 11-22-43-24 31z" stroke="var(--color-white)" strokeWidth="4" fill="url(#c)" filter="url(#shadow)">

              </path>
              {"\n"}
            </svg>
          </div>
        </div>
      </section>
    </div>
    <section id="services" className="nr-digital-section">
      <div className="nr-digital-center">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Our Digital Marketing Services"}
        </div>
        <h2 className="nr-digital-heading">
          {"Complete Online Marketing Solutions for "}
          <span className="nr-digital-accent">
            {"Your Business"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Every business has different marketing requirements. We offer a range of digital marketing services to help you reach customers, strengthen your brand and improve your online performance."}
        </p>
      </div>
      <div className="nr-service-matrix">
        <ServiceFlipCard title="Search Engine Optimization (SEO)" description="We improve your site’s content and technical performance so customers can find you in search results.">
          <span className="nr-service-violet">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Search Engine Optimization (SEO)"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Social Media Marketing" description="We plan posts and campaigns for the social platforms your customers use most.">
          <span className="nr-service-pink">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M8 10l8-5M8 14l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Social Media Marketing"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Google Ads and PPC Management" description="We target relevant searches and refine your Google Ads to make the most of your budget.">
          <span className="nr-service-sky">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M4 3l17 8-8 2-2 8zM14 14l6 6">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Google Ads and PPC Management"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Website Marketing and Conversion Optimization" description="We improve landing pages so visitors can understand your services and contact you easily.">
          <span className="nr-service-mint">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M3 4h18v14H3zM8 21h8M12 18v3M6 14l4-4 3 2 5-5">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Website Marketing and Conversion Optimization"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Branding and Graphic Design" description="We design consistent visuals that help customers recognize your brand across digital channels.">
          <span className="nr-service-orange">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M3 21l4-11L20 3l-5 13zM3 21l7-7M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Branding and Graphic Design"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Content Marketing" description="We create content that answers customer questions and helps people compare their options.">
          <span className="nr-service-violet">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M4 3h16v18H4zM8 8h8M8 12h8M8 16h5">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Content Marketing"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Local SEO Services" description="We update your business details and website to help nearby customers find your services.">
          <span className="nr-service-pink">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Local SEO Services"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="YouTube Marketing" description="We plan videos and improve your YouTube channel so viewers can discover your business.">
          <span className="nr-service-sky">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M3 5h18v14H3zM10 9l5 3-5 3z">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"YouTube Marketing"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Online Reputation Management (ORM)" description="We track what people say about your business online and help you respond to feedback.">
          <span className="nr-service-mint">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Online Reputation Management (ORM)"}
          </span>
        </ServiceFlipCard>
        <ServiceFlipCard title="Lead Generation Services" description="We connect targeted ads with landing pages and forms that turn interest into enquiries.">
          <span className="nr-service-orange">
            <svg viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-service-drawing">
              <path d="M2 4h20l-8 10v6l-4 2v-8z">

              </path>
            </svg>
          </span>
          <span className="nr-service-name">
            {"Lead Generation Services"}
          </span>
        </ServiceFlipCard>
      </div>
      <div className="w-embed w-script">

      </div>
    </section>
    <section className="nr-digital-ai">
      <div className="nr-digital-column">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"AI Search Optimization and Online Visibility"}
        </div>
        <h2 className="nr-digital-heading">
          {"Help Customers Discover Your Business Across "}
          <span className="nr-digital-accent">
            {"Search and AI Platforms"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Online discovery is changing. People now use traditional search engines as well as AI-powered platforms to research companies, compare services and find answers to their questions."}
        </p>
        <p className="nr-digital-copy">
          {"Kaswebtech Solutions focuses on improving website content and information structure so that search engines and AI systems can better understand your business, services and areas of expertise."}
        </p>
        <a href="#consult" className="nr-digital-btn w-inline-block">
          {"Improve Your AI Search Visibility"}
          <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
            <path d="M5 19L19 5M5 5H19V19">

            </path>
          </svg>
        </a>
      </div>
      <div className="nr-digital-box">
        <b>
          {"Our AI search optimization approach can include:"}
        </b>
        <ul role="list" className="nr-digital-list">
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Search intent and topic research."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Clear, informative website content."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Question-based content and FAQs."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Answer-focused headings and descriptions."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Relevant internal linking."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Organization and service structured data."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Content improvements for topical relevance."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Consistent business information across online platforms."}
          </li>
        </ul>
        <p className="nr-digital-small">
          {"These practices support discoverability across traditional search and emerging AI-powered search experiences. Inclusion in AI-generated answers depends on many external factors and cannot be guaranteed."}
        </p>
      </div>
    </section>
    <section className="nr-digital-section">
      <div className="nr-digital-center">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Our Digital Marketing Process"}
        </div>
        <h2 className="nr-digital-heading">
          {"A Clear Strategy from Research to "}
          <span className="nr-digital-accent">
            {"Optimization"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"We follow a structured process to understand your requirements, identify marketing opportunities and implement relevant digital marketing activities."}
        </p>
      </div>
      <div className="nr-digital-steps">
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"01"}
          </b>
          <h3 className="nr-digital-stage">
            {"Understand Your Business"}
          </h3>
        </div>
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"02"}
          </b>
          <h3 className="nr-digital-stage">
            {"Website and Competitor Analysis"}
          </h3>
        </div>
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"03"}
          </b>
          <h3 className="nr-digital-stage">
            {"Develop Your Marketing Strategy"}
          </h3>
        </div>
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"04"}
          </b>
          <h3 className="nr-digital-stage">
            {"Implement the Strategy"}
          </h3>
        </div>
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"05"}
          </b>
          <h3 className="nr-digital-stage">
            {"Monitor and Optimize"}
          </h3>
        </div>
        <div className="nr-digital-step">
          <b className="nr-digital-number">
            {"06"}
          </b>
          <h3 className="nr-digital-stage">
            {"Review and Improve"}
          </h3>
        </div>
      </div>
    </section>
    <section className="nr-digital-scope">
      <div className="nr-digital-column">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"What to Expect from Our Digital Marketing Services"}
        </div>
        <h2 className="nr-digital-heading">
          {"Marketing Activities Aligned with Your "}
          <span className="nr-digital-accent">
            {"Business Requirements"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Depending on your selected services and project scope, our digital marketing work can include:"}
        </p>
        <p className="nr-digital-copy">
          {"We discuss the scope of work before starting so that you understand the activities planned for your business."}
        </p>
      </div>
      <div className="nr-digital-box">
        <ul role="list" className="nr-digital-list">
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Website and digital marketing audits."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Keyword and competitor research."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Customized marketing recommendations."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"SEO and content optimization."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Paid advertising campaign management."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Social media content planning."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Landing page recommendations."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Conversion tracking guidance."}
          </li>
          <li className="nr-digital-item">
            <svg stroke="currentColor" strokeWidth="2" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-check">
              <path d="M5 12l4 4L19 6">

              </path>
            </svg>
            {"Performance updates and improvement suggestions."}
          </li>
        </ul>
      </div>
    </section>
    <section className="nr-digital-section">
      <div className="nr-digital-center">
        <h2 className="nr-digital-heading">
          {"Why Choose Kaswebtech Solutions for "}
          <span className="nr-digital-accent">
            {"Digital Marketing?"}
          </span>
        </h2>
      </div>
      <div className="nr-digital-reasons">
        <div className="nr-digital-reason-mint">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M3 21l4-11L20 3l-5 13zM3 21l7-7M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Customized Marketing Strategies"}
          </h3>
        </div>
        <div className="nr-digital-reason-pink">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M8 10l8-5M8 14l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Multiple Digital Marketing Services"}
          </h3>
        </div>
        <div className="nr-digital-reason-blue">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Search and AI Visibility Focus"}
          </h3>
        </div>
        <div className="nr-digital-reason-peach">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M4 20l6-6 4 3 7-12M14 5h7v7">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Performance Monitoring"}
          </h3>
        </div>
        <div className="nr-digital-reason-gold">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M3 4h18v13H9l-6 5zM7 9h10M7 13h6">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Transparent Communication"}
          </h3>
        </div>
        <div className="nr-digital-reason-violet">
          <div className="nr-digital-badge">
            <svg stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
              <path d="M2 7h20v14H2zM8 7V3h8v4M2 12h20M12 11v3">

              </path>
            </svg>
          </div>
          <h3 className="nr-digital-benefit">
            {"Business-Focused Approach"}
          </h3>
        </div>
      </div>
    </section>
    <section className="nr-digital-section">
      <div className="nr-digital-center">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Digital Marketing Services for Different Industries"}
        </div>
        <h2 className="nr-digital-heading">
          {"Marketing Strategies That Consider Your "}
          <span className="nr-digital-accent">
            {"Business Type"}
          </span>
        </h2>
        <p className="nr-digital-copy">
          {"Different businesses have different audiences, customer journeys and marketing requirements. We consider these differences when recommending digital marketing activities."}
        </p>
      </div>
      <p className="nr-digital-caption">
        {"Our services can support:"}
      </p>
      <div className="nr-industry-grid">
        <div className="nr-industry-card">
          <div className="nr-industry-apricot">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-industry-icon">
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
    <FaqSection id="digital-marketing-faq" title="Frequently Asked " highlight="Questions" items={digitalMarketingFaqs} />
    <div className="nr-digital-contact">
      <Link className="nr-digital-btn w-inline-block" to="/contact-us">
        {"Contact Our Team"}
        <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
          <path d="M5 19L19 5M5 5H19V19">

          </path>
        </svg>
      </Link>
    </div>
    <section id="consult" className="nr-digital-close">
      <div className="nr-digital-inner">
        <div className="nr-digital-label">
          <span className="nr-digital-dot">

          </span>
          {"Ready to Grow Your Business Online?"}
        </div>
        <h2 className="nr-digital-invite">
          {"Let's Build a Digital Marketing Strategy Around "}
          <span className="nr-digital-accent">
            {"Your Goals"}
          </span>
        </h2>
        <p className="nr-digital-light">
          {"Whether you want to improve Google visibility, attract local customers, generate business enquiries or strengthen your brand online, Kaswebtech Solutions can help you explore suitable digital marketing solutions."}
        </p>
        <p className="nr-digital-light">
          {"Tell us about your business, target audience and marketing objectives. Our team will discuss your requirements and recommend relevant next steps."}
        </p>
        <div className="nr-digital-links">
          <Link className="nr-digital-btn w-inline-block" to="/contact-us">
            {"Get a Digital Marketing Consultation"}
            <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
              <path d="M5 19L19 5M5 5H19V19">

              </path>
            </svg>
          </Link>
          <a href="mailto:info@kaswebtechsolutions.com" className="nr-digital-outline w-inline-block">
            {"Contact Our Team"}
            <svg stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
              <path d="M5 19L19 5M5 5H19V19">

              </path>
            </svg>
          </a>
        </div>
      </div>
    </section>
  </>
}
