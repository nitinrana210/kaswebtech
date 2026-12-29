import { Link } from 'react-router-dom'


export default function WhyUsSection() {

  return (
    <section className="nr-advantage-section">
      <div className="nr-studio-container">
        <div className="nr-advantage-intro">
          <div className="nr-advantage-copy">
            <div className="nr-advantage-label">
              {"THE Kaswebtech ADVANTAGE"}
            </div>
            <h2 className="nr-advantage-heading">
              {"A Technology Partner Focused on "}
              <span className="nr-advantage-accent">
                {"Your Success"}
              </span>
            </h2>
            <p className="nr-advantage-summary">
              {"Choosing the right IT partner can make a significant difference to your digital growth. Kaswebtech Solutions brings development, design and digital marketing expertise together to help businesses build reliable and effective digital experiences."}
            </p>
          </div>
          <Link to="/contact-us" className="nr-advantage-link">
            {"Start Your Project ↗"}
          </Link>
        </div>
        <div className="nr-advantage-grid">
          <div className="nr-benefit-business">
            <div aria-hidden="true" className="nr-symbol-business">

            </div>
            <h3 className="nr-benefit-title">
              {"Business-Focused Solutions"}
            </h3>
            <p className="nr-benefit-text">
              {"We understand your objectives and develop solutions that address your specific business and customer requirements."}
            </p>
          </div>
          <div className="nr-benefit-technical">
            <div aria-hidden="true" className="nr-symbol-technical">

            </div>
            <h3 className="nr-benefit-title">
              {"Experienced Technical Team"}
            </h3>
            <p className="nr-benefit-text">
              {"Our development team works with modern technologies and established platforms to deliver customized digital solutions."}
            </p>
          </div>
          <div className="nr-benefit-search">
            <div aria-hidden="true" className="nr-symbol-search">

            </div>
            <h3 className="nr-benefit-title">
              {"SEO-Conscious Development"}
            </h3>
            <p className="nr-benefit-text">
              {"We consider website structure, mobile responsiveness, technical performance and search engine accessibility throughout development."}
            </p>
          </div>
          <div className="nr-benefit-communication">
            <div aria-hidden="true" className="nr-symbol-communication">

            </div>
            <h3 className="nr-benefit-title">
              {"Reliable Communication"}
            </h3>
            <p className="nr-benefit-text">
              {"We prioritize transparent communication, project coordination and collaboration at every stage."}
            </p>
          </div>
          <div className="nr-benefit-scale">
            <div aria-hidden="true" className="nr-symbol-scale">

            </div>
            <h3 className="nr-benefit-title">
              {"Scalable Technology"}
            </h3>
            <p className="nr-benefit-text">
              {"We build flexible digital solutions that can adapt to changing business needs and future expansion."}
            </p>
          </div>
          <div className="nr-benefit-support">
            <div aria-hidden="true" className="nr-symbol-support">

            </div>
            <h3 className="nr-benefit-title">
              {"Continued Technical Support"}
            </h3>
            <p className="nr-benefit-text">
              {"We provide ongoing assistance, website maintenance, troubleshooting and technical improvements."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
