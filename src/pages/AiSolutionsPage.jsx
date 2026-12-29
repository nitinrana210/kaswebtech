import { useState } from 'react'
import { Link } from 'react-router-dom'
import FaqSection from '../components/ui/FaqSection.jsx'
import { aiSolutionsFaqs } from '../data/aiSolutionsFaqs.js'
import '../styles/pages/ai-solutions-services.css'

const serviceCategories = ["AI Search", "Automation & Chatbots", "Content & Analytics"]

export default function AiSolutionsPage() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [showComparison, setShowComparison] = useState(false)
  return <>
    <div>
      <div className="nr-digital-sunrise">
        <section className="nr-digital-hero">
          <div className="nr-digital-column">
            <div className="nr-digital-label">
              <span className="nr-digital-dot">

              </span>
              {"AI Solutions & AI Search Optimization Services"}
            </div>
            <h1 className="nr-seo-headline">
              {"Transform Your Business with "}
              <span className="nr-digital-accent">
                {"AI, Automation, AIO, AEO & GEO"}
              </span>
            </h1>
            <p className="nr-digital-copy">
              {"Artificial intelligence is changing how businesses operate, communicate with customers and appear in online search results. Kas Webtech Solutions provides AI-powered digital solutions to help businesses improve efficiency, automate processes and strengthen their online visibility."}
            </p>
            <p className="nr-digital-copy">
              {"Whether you want to automate business operations, improve your website's visibility in AI-powered search or create smarter customer experiences, we develop solutions around your business requirements."}
            </p>
            <div className="nr-digital-actions">
              <Link className="nr-digital-btn w-inline-block" to="/contact-us#k3-full-name">
                {"Discuss Your AI Project"}
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                  <path d="M5 19L19 5M5 5H19V19">

                  </path>
                </svg>
              </Link>
              <a href="#services" className="nr-digital-ghost w-inline-block">
                {"Explore AI Services"}
                <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-glyph">
                  <path d="M5 19L19 5M5 5H19V19">

                  </path>
                </svg>
              </a>
            </div>
          </div>
          <div className="ai-art">
            <svg viewBox="0 0 560 510" role="img" aria-label="AI processor connecting search, customer chat and business automation" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="sun" x2=".3" y2="1">
                  <stop stopColor="var(--color-ai-solutions-surface)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-2)">

                  </stop>
                </linearGradient>
                <linearGradient id="top" x2=".8" y2="1">
                  <stop stopColor="var(--color-ai-solutions-surface-3)">

                  </stop>
                  <stop offset=".5" stopColor="var(--color-ai-solutions-surface-4)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-5)">

                  </stop>
                </linearGradient>
                <linearGradient id="edge">
                  <stop stopColor="var(--color-ai-solutions-surface-6)">

                  </stop>
                  <stop offset=".5" stopColor="var(--color-ai-solutions-surface-7)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-8)">

                  </stop>
                </linearGradient>
                <linearGradient id="lilac">
                  <stop stopColor="var(--color-ai-solutions-surface-9)">

                  </stop>
                  <stop offset=".5" stopColor="var(--color-ai-solutions-surface-10)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-11)">

                  </stop>
                </linearGradient>
                <filter id="soft" x="-60%" y="-70%" width="220%" height="260%">
                  <feDropShadow dx="0" dy="13" stdDeviation="12" floodColor="var(--color-ai-solutions-surface-12)" floodOpacity=".19">

                  </feDropShadow>
                </filter>
                <filter id="tiny" x="-60%" y="-70%" width="220%" height="260%">
                  <feDropShadow dx="1" dy="5" stdDeviation="3" floodColor="var(--color-ai-solutions-surface-13)" floodOpacity=".3">

                  </feDropShadow>
                </filter>
                <path id="layer" d="M-136 -18L-26 -78Q0 -92 26 -78L136 -18Q165 0 136 18L26 78Q0 92 -26 78L-136 18Q-165 0 -136 -18Z">

                </path>
                <path id="rim" d="M-150 0L-150 21Q-150 32 -136 40L-26 100Q0 114 26 100L136 40Q150 32 150 21V0Z">

                </path>
                <path id="spark" d="M0 -24Q2 -2 24 0Q2 2 0 24Q-2 2 -24 0Q-2 -2 0 -24">

                </path>
              </defs>
              <circle cx="278" cy="256" r="201" fill="url(#sun)">

              </circle>
              <circle cx="278" cy="256" r="224" stroke="var(--color-ai-solutions-surface-14)" strokeWidth="1.6" strokeDasharray="5 7" fill="none">

              </circle>
              <g fill="none" stroke="var(--color-white)" strokeWidth="3" strokeLinecap="round">
                <path d="M104 149L188 192M349 196L441 144M144 355L202 325M358 317L455 370M282 77V160M282 367V432">

                </path>
                <path d="M95 259H150L181 274M374 255L411 232H467">

                </path>
              </g>
              <g fill="var(--color-white)">
                <circle cx="94" cy="259" r="7">

                </circle>
                <circle cx="466" cy="232" r="7">

                </circle>
                <circle cx="282" cy="80" r="7">

                </circle>
                <circle cx="282" cy="429" r="7">

                </circle>
              </g>
              <g transform="translate(278 298)" filter="url(#soft)">
                <use href="#rim" fill="url(#lilac)">

                </use>
                <use href="#layer" fill="var(--color-ai-solutions-surface-15)" stroke="var(--color-white)" strokeWidth="2">

                </use>
                <g transform="translate(0 -44)">
                  <use href="#rim" fill="var(--color-ai-solutions-surface-16)">

                  </use>
                  <use href="#layer" fill="var(--color-white)" stroke="var(--color-white)" strokeWidth="2">

                  </use>
                </g>
                <g transform="translate(0 -91)">
                  <use href="#rim" fill="url(#edge)">

                  </use>
                  <use href="#layer" fill="url(#top)" stroke="var(--color-ai-solutions-surface-17)" strokeWidth="2.5">

                  </use>
                  <g transform="matrix(.94 .51 -.94 .51 0 1)" filter="url(#tiny)">
                    <text x="0" y="31" fontFamily="Helvetica,Arial,sans-serif" fontWeight="bold" fontSize="96" textAnchor="middle" fill="var(--color-white)" letterSpacing="-5">
                      {"AI"}
                    </text>
                  </g>
                </g>
              </g>
              <g filter="url(#soft)" fontFamily="Helvetica,Arial,sans-serif" fontSize="19" fontWeight="700" fill="var(--color-learn-metric-surface)">
                <g transform="translate(35 90) rotate(-8)">
                  <rect width="165" height="63" rx="20" fill="var(--color-white)">

                  </rect>
                  <circle cx="33" cy="31" r="21" fill="var(--color-staff-intro-surface-2)">

                  </circle>
                  <g stroke="var(--color-ai-solutions-surface-18)" fill="none" strokeWidth="3">
                    <circle cx="31" cy="29" r="9">

                    </circle>
                    <path d="M38 36L45 43">

                    </path>
                  </g>
                  <text x="64" y="39">
                    {"AI Search"}
                  </text>
                </g>
                <g transform="translate(422 92) rotate(10)">
                  <rect width="87" height="87" rx="24" fill="var(--color-ai-solutions-surface-19)" stroke="var(--color-white)" strokeWidth="4">

                  </rect>
                  <path d="M19 32Q19 22 30 22H57Q68 22 68 32V47Q68 57 57 57H40L27 68V57Q19 56 19 47Z" fill="var(--color-white)">

                  </path>
                  <path d="M31 40H56" stroke="var(--color-ai-solutions-surface-20)" strokeWidth="6" strokeDasharray="1 11" strokeLinecap="round">

                  </path>
                </g>
                <g transform="translate(33 330) rotate(-10)">
                  <rect width="91" height="86" rx="22" fill="var(--color-white)">

                  </rect>
                  <path d="M22 64V52M45 64V42M68 64V30" stroke="var(--color-ai-solutions-surface-21)" strokeWidth="12" strokeLinecap="round">

                  </path>
                  <path d="M17 42L36 26L48 33L70 14M56 14H70V28" stroke="var(--color-ai-solutions-surface-22)" strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round">

                  </path>
                </g>
                <g transform="translate(341 350) rotate(6)">
                  <rect width="192" height="64" rx="19" fill="var(--color-white)">

                  </rect>
                  <circle cx="33" cy="32" r="21" fill="var(--color-ai-solutions-surface-23)">

                  </circle>
                  <path d="M37 14L20 36H31L28 50L46 28H34Z" fill="var(--color-accent)">

                  </path>
                  <text x="64" y="39">
                    {"Automation"}
                  </text>
                </g>
              </g>
              <g fill="var(--color-accent)">
                <use href="#spark" transform="translate(373 59)">

                </use>
                <use href="#spark" transform="translate(74 201) scale(.65)">

                </use>
                <use href="#spark" transform="translate(203 438) scale(.8)">

                </use>
              </g>
            </svg>
          </div>
        </section>
      </div>
      <section className="nr-digital-section" id="services">
        <div className="nr-digital-center">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"What we do"}
          </div>
          <h2 className="nr-digital-heading">
            {"Our AI Solutions "}
            <span className="nr-digital-accent">
              {"& Services"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"We help businesses implement practical AI technologies to improve digital operations, marketing activities and customer interactions."}
          </p>
        </div>
        <div className="nr-picker" role="group" aria-label="Service categories">
          {serviceCategories.map((label, index) => <button key={label} id={`ai-category-${index}`} type="button" aria-controls={`nr-panel${index}`} aria-pressed={activeCategory === index} onClick={() => setActiveCategory(index)}>{label}</button>)}
        </div>
        <div hidden={activeCategory !== 0} className="nr-show" id="nr-panel0" role="region" aria-labelledby="ai-category-0">
          <div className="nr-picture">
            <svg viewBox="0 0 350 280" aria-hidden="true">
              <defs>
                <linearGradient id="g0" x2="0" y2="1">
                  <stop stopColor="var(--color-ai-solutions-surface-24)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-25)">

                  </stop>
                </linearGradient>
                <path id="spark0" d="M0-21Q2-2 21 0Q2 2 0 21Q-2 2-21 0Q-2-2 0-21">

                </path>
              </defs>
              <circle cx="175" cy="140" r="129" fill="var(--color-ai-solutions-surface-26)">

              </circle>
              <circle cx="175" cy="140" r="137" stroke="var(--color-white)" strokeDasharray="4 6" fill="none">

              </circle>
              <g strokeLinecap="round" strokeLinejoin="round" className="ai-service-art-shadow">
                <rect x="52" y="62" width="246" height="162" rx="18" fill="var(--color-white)">

                </rect>
                <rect x="73" y="86" width="202" height="35" rx="17" fill="var(--color-newsletter-controls-border)">

                </rect>
                <circle cx="95" cy="102" r="7" stroke="var(--color-ai-solutions-surface-27)" strokeWidth="3" fill="none">

                </circle>
                <path d="M100 107l6 6M120 103h86" stroke="var(--color-ai-solutions-surface-27)" strokeWidth="4">

                </path>
                <path d="M78 146h88M78 178h71M78 195h100" stroke="var(--color-ai-solutions-surface-28)" strokeWidth="9">

                </path>
                <path d="M78 146h88" stroke="var(--color-ai-solutions-surface-29)" strokeWidth="10">

                </path>
                <path d="M264 198l55 55" stroke="var(--color-ai-solutions-surface-30)" strokeWidth="21">

                </path>
                <circle cx="235" cy="166" r="53" fill="var(--color-white)" stroke="url(#g0)" strokeWidth="13">

                </circle>
                <use href="#spark0" transform="translate(235 165) scale(1.3)" fill="var(--color-ai-solutions-surface-31)">

                </use>
              </g>
              <use href="#spark0" transform="translate(51 42)" fill="var(--color-ai-solutions-surface-32)">

              </use>
              <use href="#spark0" transform="translate(302 26) scale(.55)" fill="var(--color-ai-solutions-surface-33)">

              </use>
              <use href="#spark0" transform="translate(87 250) scale(.62)" fill="var(--color-ai-solutions-surface-33)">

              </use>
            </svg>
          </div>
          <div>
            <article>
              <strong>
                {"01"}
              </strong>
              <div>
                <h3>
                  {"AI Search Optimization (AIO)"}
                </h3>
                <p>
                  {"Improve how AI-powered search systems understand your website, business information and digital content. Our AIO services focus on content structure, topical relevance, entity information, technical accessibility and structured data."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"02"}
              </strong>
              <div>
                <h3>
                  {"Answer Engine Optimization (AEO)"}
                </h3>
                <p>
                  {"Make your website content more useful for search engines and AI-powered answer platforms. We optimize content with clear answers, relevant questions, structured information and customer-focused explanations."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"03"}
              </strong>
              <div>
                <h3>
                  {"Generative Engine Optimization (GEO)"}
                </h3>
                <p>
                  {"Strengthen your brand's discoverability across generative AI platforms. Our GEO strategies focus on original content, brand consistency, topical authority and credible information that AI systems can understand and potentially reference."}
                </p>
              </div>
            </article>
          </div>
        </div>
        <div hidden={activeCategory !== 1} className="nr-show" id="nr-panel1" role="region" aria-labelledby="ai-category-1">
          <div className="nr-picture">
            <svg viewBox="0 0 350 280" aria-hidden="true">
              <defs>
                <linearGradient id="g1" x2="0" y2="1">
                  <stop stopColor="var(--color-ai-solutions-surface-24)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-25)">

                  </stop>
                </linearGradient>
                <path id="spark1" d="M0-21Q2-2 21 0Q2 2 0 21Q-2 2-21 0Q-2-2 0-21">

                </path>
              </defs>
              <circle cx="175" cy="140" r="129" fill="var(--color-ai-solutions-surface-26)">

              </circle>
              <circle cx="175" cy="140" r="137" stroke="var(--color-white)" strokeDasharray="4 6" fill="none">

              </circle>
              <g strokeLinecap="round" strokeLinejoin="round" className="ai-service-art-shadow">
                <path d="M70 90V220H255V129" fill="none" stroke="var(--color-white)" strokeWidth="6" strokeDasharray="8 12">

                </path>
                <rect x="35" y="49" width="79" height="73" rx="20" fill="var(--color-ai-solutions-surface-34)">

                </rect>
                <path d="M54 72h40v26H54zM54 72l20 15 20-15" stroke="var(--color-white)" strokeWidth="4" fill="none">

                </path>
                <rect x="145" y="48" width="169" height="129" rx="36" fill="var(--color-white)">

                </rect>
                <path d="M230 175l34 21v-26" fill="var(--color-white)">

                </path>
                <rect x="166" y="74" width="126" height="77" fill="var(--color-ai-solutions-surface-35)" rx="29">

                </rect>
                <path d="M205 103v17M252 103v17" stroke="var(--color-ai-solutions-surface-36)" strokeWidth="11">

                </path>
                <circle cx="140" cy="220" r="37" fill="url(#g1)">

                </circle>
                <path d="M123 220l12 12 22-25" stroke="var(--color-white)" strokeWidth="7" fill="none">

                </path>
              </g>
              <use href="#spark1" transform="translate(51 42)" fill="var(--color-ai-solutions-surface-32)">

              </use>
              <use href="#spark1" transform="translate(302 26) scale(.55)" fill="var(--color-ai-solutions-surface-33)">

              </use>
              <use href="#spark1" transform="translate(87 250) scale(.62)" fill="var(--color-ai-solutions-surface-33)">

              </use>
            </svg>
          </div>
          <div>
            <article>
              <strong>
                {"01"}
              </strong>
              <div>
                <h3>
                  {"AI Chatbot Development"}
                </h3>
                <p>
                  {"Improve customer communication with AI-powered chatbots. We develop chatbot solutions that can assist with customer enquiries, frequently asked questions, service information and lead collection."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"02"}
              </strong>
              <div>
                <h3>
                  {"AI Business Automation"}
                </h3>
                <p>
                  {"Reduce repetitive manual tasks through intelligent automation workflows. We help connect business applications and automate processes such as lead notifications, customer follow-ups, data handling and routine operations."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"03"}
              </strong>
              <div>
                <h3>
                  {"AI Integration & Development"}
                </h3>
                <p>
                  {"Connect suitable AI tools and technologies with your existing websites, applications and business systems. We plan integrations according to your technical requirements and operational goals."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"04"}
              </strong>
              <div>
                <h3>
                  {"AI-Powered Customer Engagement"}
                </h3>
                <p>
                  {"Improve customer interactions through personalized communication, automated responses and intelligent workflows that support different stages of the customer journey."}
                </p>
              </div>
            </article>
          </div>
        </div>
        <div hidden={activeCategory !== 2} className="nr-show" id="nr-panel2" role="region" aria-labelledby="ai-category-2">
          <div className="nr-picture">
            <svg viewBox="0 0 350 280" aria-hidden="true">
              <defs>
                <linearGradient id="g2" x2="0" y2="1">
                  <stop stopColor="var(--color-ai-solutions-surface-24)">

                  </stop>
                  <stop offset="1" stopColor="var(--color-ai-solutions-surface-25)">

                  </stop>
                </linearGradient>
                <path id="spark2" d="M0-21Q2-2 21 0Q2 2 0 21Q-2 2-21 0Q-2-2 0-21">

                </path>
              </defs>
              <circle cx="175" cy="140" r="129" fill="var(--color-ai-solutions-surface-26)">

              </circle>
              <circle cx="175" cy="140" r="137" stroke="var(--color-white)" strokeDasharray="4 6" fill="none">

              </circle>
              <g strokeLinecap="round" strokeLinejoin="round" className="ai-service-art-shadow">
                <rect x="50" y="51" width="248" height="178" rx="23" fill="var(--color-white)">

                </rect>
                <path d="M82 83h61" stroke="var(--color-ai-solutions-surface-37)" strokeWidth="10">

                </path>
                <path d="M95 196v-29M146 196v-58M197 196v-41M248 196V98" stroke="url(#g2)" strokeWidth="26">

                </path>
                <path d="M83 139l63-39 49 18 83-76m-38 1h39v36" stroke="var(--color-ai-solutions-surface-38)" strokeWidth="9" fill="none">

                </path>
              </g>
              <use href="#spark2" transform="translate(51 42)" fill="var(--color-ai-solutions-surface-32)">

              </use>
              <use href="#spark2" transform="translate(302 26) scale(.55)" fill="var(--color-ai-solutions-surface-33)">

              </use>
              <use href="#spark2" transform="translate(87 250) scale(.62)" fill="var(--color-ai-solutions-surface-33)">

              </use>
            </svg>
          </div>
          <div>
            <article>
              <strong>
                {"01"}
              </strong>
              <div>
                <h3>
                  {"AI Content Creation & Optimization"}
                </h3>
                <p>
                  {"Improve your content workflow using AI-assisted research, planning and optimization. We help develop useful, original and well-structured content aligned with your brand and audience."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"02"}
              </strong>
              <div>
                <h3>
                  {"AI Marketing Solutions"}
                </h3>
                <p>
                  {"Use AI-powered tools to support marketing research, audience analysis, campaign planning and performance evaluation. We help businesses identify opportunities and make informed marketing decisions."}
                </p>
              </div>
            </article>
            <article>
              <strong>
                {"03"}
              </strong>
              <div>
                <h3>
                  {"AI Data Analysis"}
                </h3>
                <p>
                  {"Organize and analyze business information using suitable AI-powered tools. Identify patterns, understand performance and turn available data into useful business insights."}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="nr-seo-process ai-compare" id="ai-search">
        <div className="nr-digital-center">
          <h2 className="nr-digital-heading">
            <span className="nr-digital-accent">
              {"AIO, AEO & GEO"}
            </span>
            {" — Optimize Your Business for AI Search"}
          </h2>
          <p className="nr-digital-copy">
            {"Customers are increasingly using AI-powered search tools to discover businesses, research services and compare solutions. Your website needs useful, accessible and well-organized information to participate effectively in this changing search environment."}
          </p>
          <p className="nr-digital-copy">
            {"Kaswebtech Solutions offers three complementary optimization approaches."}
          </p>
          <div className="ai-switch" role="group" aria-label="AI search comparison view">
          <button type="button" aria-pressed={!showComparison} aria-controls="ai-compare-0 ai-compare-1 ai-compare-2" onClick={() => setShowComparison(false)}>Overview</button>
          <button type="button" aria-pressed={showComparison} aria-controls="ai-compare-0 ai-compare-1 ai-compare-2" onClick={() => setShowComparison(true)}>Compare services</button>
        </div>
        </div>
        <div className="ai-three">
          <article>
            <b>
              {"AIO"}
            </b>
            <h3>
              {"AI Optimization"}
            </h3>
            <p>
              {"AIO focuses on improving how AI systems interpret and understand your website and business information."}
            </p>
            <ul hidden={!showComparison} id="ai-compare-0">
              <li>
                {"Website content structure and optimization."}
              </li>
              <li>
                {"Brand and business entity consistency."}
              </li>
              <li>
                {"Topic and keyword relevance."}
              </li>
              <li>
                {"Technical accessibility and crawlability."}
              </li>
              <li>
                {"Relevant structured data implementation."}
              </li>
              <li>
                {"Clear and informative website content."}
              </li>
            </ul>
          </article>
          <article>
            <b>
              {"AEO"}
            </b>
            <h3>
              {"Answer Engine Optimization"}
            </h3>
            <p>
              {"AEO focuses on helping your content answer customer questions clearly and accurately."}
            </p>
            <ul hidden={!showComparison} id="ai-compare-1">
              <li>
                {"Customer question and search intent research."}
              </li>
              <li>
                {"Question-based content development."}
              </li>
              <li>
                {"Clear answers and informative FAQs."}
              </li>
              <li>
                {"Service and product information optimization."}
              </li>
              <li>
                {"Structured content organization."}
              </li>
              <li>
                {"Relevant schema implementation."}
              </li>
            </ul>
          </article>
          <article>
            <b>
              {"GEO"}
            </b>
            <h3>
              {"Generative Engine Optimization"}
            </h3>
            <p>
              {"GEO focuses on improving your brand's discoverability and potential representation in generative AI responses."}
            </p>
            <ul hidden={!showComparison} id="ai-compare-2">
              <li>
                {"Original and informative content development."}
              </li>
              <li>
                {"Topical authority improvement."}
              </li>
              <li>
                {"Consistent brand information."}
              </li>
              <li>
                {"Credible supporting information and references."}
              </li>
              <li>
                {"Entity and contextual content optimization."}
              </li>
              <li>
                {"Website content improvements for AI understanding."}
              </li>
            </ul>
          </article>
        </div>
        <p className="nr-digital-copy ai-goal">
          <strong>
            {"Our goal is to help your business build a stronger digital presence"}
          </strong>
          {" across traditional search engines, answer engines and generative AI experiences."}
        </p>
      </section>
      <section className="nr-digital-section">
        <div className="nr-digital-center">
          <h2 className="nr-digital-heading">
            {"Why Choose Kas Webtech Solutions for "}
            <span className="nr-digital-accent">
              {"AI Services?"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"We combine web development, digital marketing and automation expertise to deliver practical AI solutions."}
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
              {"Business-Focused Solutions"}
            </h3>
            <p className="nr-digital-copy">
              {"AI strategies aligned with your operational and marketing goals."}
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
              {"AI Search Expertise"}
            </h3>
            <p className="nr-digital-copy">
              {"AIO, AEO and GEO optimization for evolving search experiences."}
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
              {"Intelligent Automation"}
            </h3>
            <p className="nr-digital-copy">
              {"Workflows designed to reduce repetitive tasks."}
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
              {"Customized Chatbots"}
            </h3>
            <p className="nr-digital-copy">
              {"AI-powered customer communication solutions."}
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
              {"Content Optimization"}
            </h3>
            <p className="nr-digital-copy">
              {"Useful, relevant and well-structured digital content."}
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
              {"Technical Integration"}
            </h3>
            <p className="nr-digital-copy">
              {"Connecting suitable AI tools with existing business systems."}
            </p>
          </div>
          <div className="nr-seo-strategy">
            <div className="nr-digital-badge">
              <svg stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true" className="nr-digital-mark">
                <path d="M3 3V21H22M8 16V11M13 16V5M18 16V9">

                </path>
              </svg>
            </div>
            <h3 className="nr-seo-benefit">
              {"Performance Monitoring"}
            </h3>
            <p className="nr-digital-copy">
              {"Reviewing results and identifying opportunities for improvement."}
            </p>
          </div>
        </div>
      </section>
      <section className="nr-seo-process">
        <div className="nr-digital-center">
          <h2 className="nr-digital-heading">
            {"Our AI Implementation "}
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
              {"Requirement Analysis"}
            </h3>
            <p className="nr-digital-copy">
              {"We understand your business, current systems, challenges and objectives."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"02"}
            </b>
            <h3 className="nr-digital-stage">
              {"Research & Planning"}
            </h3>
            <p className="nr-digital-copy">
              {"We identify suitable AI technologies, automation opportunities and optimization requirements."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"03"}
            </b>
            <h3 className="nr-digital-stage">
              {"Solution Development"}
            </h3>
            <p className="nr-digital-copy">
              {"We plan the AI solution, content strategy, integrations or automation workflows according to your needs."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"04"}
            </b>
            <h3 className="nr-digital-stage">
              {"Implementation & Integration"}
            </h3>
            <p className="nr-digital-copy">
              {"We configure and implement the selected tools, workflows and website improvements."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"05"}
            </b>
            <h3 className="nr-digital-stage">
              {"Testing & Evaluation"}
            </h3>
            <p className="nr-digital-copy">
              {"We review functionality, accuracy, usability and relevant performance indicators."}
            </p>
          </div>
          <div className="nr-seo-step">
            <b className="nr-digital-number">
              {"06"}
            </b>
            <h3 className="nr-digital-stage">
              {"Ongoing Optimization"}
            </h3>
            <p className="nr-digital-copy">
              {"We identify opportunities to improve your AI solutions as technologies and business requirements evolve."}
            </p>
          </div>
        </div>
      </section>
      <section className="nr-digital-section">
        <div className="nr-digital-center">
          <div className="nr-digital-label">
            <span className="nr-digital-dot">

            </span>
            {"Industries"}
          </div>
          <h2 className="nr-digital-heading">
            {"AI Solutions for "}
            <span className="nr-digital-accent">
              {"Different Industries"}
            </span>
          </h2>
          <p className="nr-digital-copy">
            {"We develop AI-based strategies and solutions for businesses across different sectors, including:"}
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
              {"eCommerce and online retail"}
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
              {"Real estate and property businesses"}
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
              {"Healthcare and professional services"}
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
              {"Startups and growing companies"}
            </div>
          </div>
          <div className="nr-industry-card">
            <div className="nr-industry-aqua">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" className="nr-industry-icon">
                <path d="M2 11L10 9L17 3Q21 0 21 5L15 12L18 20L15 21L10 15L5 18L3 16L6 14Z">

                </path>
              </svg>
            </div>
            <div className="nr-industry-title">
              {"Travel and hospitality"}
            </div>
          </div>
        </div>
        <p className="nr-digital-copy em-tail">
          {"Our solutions are selected according to each business's objectives, technical requirements and available resources."}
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
            {"Take Your Business Forward with "}
            <span className="nr-digital-accent">
              {"AI Solutions"}
            </span>
          </h2>
          <p className="nr-digital-light">
            {"Make your business more efficient, improve customer experiences and strengthen your digital visibility with Kas Webtech Solutions."}
          </p>
          <p className="nr-digital-light">
            {"From AI chatbot development and business automation to AIO, AEO and GEO services, we help you explore practical solutions for the evolving digital landscape."}
          </p>
          <p className="nr-digital-light">
            {"Let's discuss how AI can support your business growth."}
          </p>
          <div className="nr-digital-links">
            <Link className="nr-digital-btn w-inline-block" to="/contact-us">
              {"Discuss Your AI Project"}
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
      <FaqSection id="ai-solutions-services-faq" title="Frequently Asked " highlight="Questions" items={aiSolutionsFaqs} />
    </div>
  </>
}
