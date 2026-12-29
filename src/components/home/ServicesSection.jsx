import { Link } from 'react-router-dom'
import ServiceCarousel from '../ui/ServiceCarousel.jsx'

export default function ServicesSection() {

  return (
    <div className="nr-studio-services-outer nr-fan-enabled" id="services">
      <div className="nr-studio-container">
        <section className="nr-studio-services">
          <div className="nr-studio-services-inner">
            <div className="nr-studio-label">
              {"WHAT WE DO"}
            </div>
            <h2 className="nr-studio-title">
              {"Comprehensive IT Services to Build, Grow and Scale Your Business"}
            </h2>
            <p className="nr-studio-summary">
              {"Kaswebtech Solutions provides professional IT and digital services to help businesses strengthen their online presence, improve customer experiences and streamline operations."}
            </p>
          </div>
          <ServiceCarousel>
            <Link to="/digital-marketing" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-marketing">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Digital Marketing"}
              </h3>
              <p className="nr-expertise-text">
                {"We help businesses strengthen their digital presence through strategic marketing campaigns. Our services include social media marketing, Google Ads, Meta Ads, content marketing and digital brand promotion, with a focus on reaching relevant audiences and generating leads."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Digital Marketing"}
              </div>
            </Link>
            <a href="https://kaswebtechsolutions.com/website-development-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-web">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Web Development"}
              </h3>
              <p className="nr-expertise-text">
                {"We provide custom website development services to help businesses build professional, responsive and high-performing websites. From business websites to dynamic web applications, our development solutions are tailored to your functionality, design and performance requirements."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Web Development"}
              </div>
            </a>
            <a href="https://kaswebtechsolutions.com/website-designing-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-design">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Web Design & UI/UX"}
              </h3>
              <p className="nr-expertise-text">
                {"Our website design services focus on creating visually engaging and user-friendly digital experiences. We combine brand identity, intuitive navigation, responsive layouts and thoughtful interface design to help businesses connect effectively with their audiences."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Web Design"}
              </div>
            </a>
            <a href="https://kaswebtechsolutions.com/shopify-development-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-shopify">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Shopify & eCommerce Development"}
              </h3>
              <p className="nr-expertise-text">
                {"We develop customized Shopify stores that combine attractive design, seamless shopping experiences and reliable functionality. Our services include Shopify theme development, Liquid customization, Figma to Shopify conversion, app integrations, store redesign and ongoing support."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Shopify Development"}
              </div>
            </a>
            <Link to="/seo-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-seo">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"SEO Services"}
              </h3>
              <p className="nr-expertise-text">
                {"Our search engine optimization services help businesses improve organic visibility, attract relevant website traffic and strengthen their search presence. We focus on keyword research, technical SEO, on-page optimization, content strategy and website structure."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore SEO Services"}
              </div>
            </Link>
            <a href="https://kaswebtechsolutions.com/web-application-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-software">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Software & Application Development"}
              </h3>
              <p className="nr-expertise-text">
                {"We develop customized software and web applications designed to address specific business requirements. Our solutions focus on functionality, usability, integration capabilities and scalability."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Software Development"}
              </div>
            </a>
            <a href="https://kaswebtechsolutions.com/ai-solutions-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-automation">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Business Automation Solutions"}
              </h3>
              <p className="nr-expertise-text">
                {"Simplify repetitive business operations through workflow automation, API integrations and connected digital tools. We help businesses improve operational efficiency, reduce manual tasks and streamline everyday processes."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Automation Solutions"}
              </div>
            </a>
            <a href="https://kaswebtechsolutions.com/graphics-designing-services" className="nr-expertise-card w-inline-block">
              <div className="nr-expertise-top">
                <div aria-hidden="true" className="nr-studio-icon nr-expertise-icon-graphics">

                </div>
              </div>
              <h3 className="nr-expertise-title">
                {"Graphic Designing"}
              </h3>
              <p className="nr-expertise-text">
                {"We create professional visual assets that strengthen brand communication, including logos, brochures, website graphics, social media creatives and marketing materials."}
              </p>
              <div className="nr-expertise-cta">
                {"Explore Graphic Design"}
              </div>
            </a>
          </ServiceCarousel>
        </section>
      </div>
    </div>
  )
}
