import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import '../styles/pages/our-staff.css'

export default function StaffPage() {
  return (
    <>
    <div id="main" className="nr-staff-page">
      <div className="nr-staff-container">
        <section className="nr-staff-intro">
          <div className="nr-staff-eyebrow">
            {"OUR STAFF"}
          </div>
          <svg viewBox="0 0 160 150" aria-hidden="true" className="nr-staff-code-illustration">
            <defs>
              <lineargradient id="u" x2=".7" y2="1">
                <stop stopColor="var(--color-staffpage-surface)">

                </stop>
                <stop offset="1" stopColor="var(--color-staffpage-surface-2)">

                </stop>
              </lineargradient>
            </defs>
            <rect x="24" y="29" width="106" height="101" rx="26" fill="var(--color-staffpage-surface-3)">

            </rect>
            <rect x="24" y="20" width="106" height="101" rx="26" fill="var(--color-staffpage-surface-4)">

            </rect>
            <path d="M55 58L41 71 55 83 M85 48L68 94 M99 58L113 71 99 83" fill="none" stroke="var(--color-white)" strokeWidth="8" strokeLinejoin="round" strokeLinecap="round">

            </path>
            <path fill="var(--color-accent)" d="M142 5Q142 22 157 22Q142 24 142 40Q140 23 126 22Q142 20 142 5">

            </path>
          </svg>
          <h1 className="nr-staff-project-heading">
            {"Meet the Team Behind "}
            <span className="nr-staff-heading-highlight">
              {"Kaswebtech Solutions"}
            </span>
          </h1>
          <div className="nr-staff-overview">
            <p className="nr-staff-tagline">
              {"The People Behind Your Digital Projects"}
            </p>
            <p className="nr-staff-overview-copy">
              {"At Kaswebtech Solutions, our team brings together professionals focused on building, improving and supporting digital experiences. We work collaboratively to understand business requirements and deliver practical technology solutions."}
            </p>
          </div>
          <svg viewBox="0 0 160 150" aria-hidden="true" className="nr-staff-shopping-bag">
            <defs>
              <lineargradient id="o" x2=".8" y2="1">
                <stop stopColor="var(--color-staffpage-surface-5)">

                </stop>
                <stop offset="1" stopColor="var(--color-staffpage-surface-6)">

                </stop>
              </lineargradient>
            </defs>
            <path d="M74 53C69 -2 117 3 112 54" fill="none" stroke="var(--color-staffpage-surface-7)" strokeWidth="7">

            </path>
            <path d="M112 37L130 46 145 123 117 137 83 110Z" fill="var(--color-staffpage-surface-8)">

            </path>
            <path d="M35 48L112 37 117 137 23 126Z" fill="var(--color-accent)">

            </path>
            <path d="M55 59C53 2 98 1 93 54" fill="none" stroke="var(--color-staffpage-surface-9)" strokeWidth="8" strokeLinecap="round">

            </path>
            <path d="M48 83Q68 116 92 82" stroke="var(--color-white)" fill="none" strokeWidth="7" strokeLinecap="round">

            </path>
            <path fill="var(--color-staffpage-surface-10)" d="M17 11Q17 30 33 30Q17 32 17 49Q15 31 1 30Q17 28 17 11">

            </path>
          </svg>
        </section>
        <div className="nr-staff-team-intro">
          <h2 className="nr-staff-team-title">
            {"Meet Our "}
            <span className="nr-staff-heading-highlight">
              {"Team"}
            </span>
          </h2>
          <p className="nr-staff-overview-copy">
            {"Get to know the people contributing to our projects. Explore their professional profiles to learn more about their work and experience."}
          </p>
        </div>
        <section aria-label="Shopify team members" className="nr-staff-team-grid">
          <a aria-label="View Kuldeepak Thakur on Upwork" href="https://www.upwork.com/freelancers/~010cbb6909a19f10f0" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-lavender">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-15dda528a0.png" loading="eager" sizes="115px" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Kuldeepak Thakur"}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Amin Chand on Upwork" href="https://www.upwork.com/freelancers/~01b1de123721027b8f" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-peach">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-6f357ed95b.png" loading="eager" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Amin Chand"}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Sumit Sharma on Upwork" href="https://www.upwork.com/freelancers/~019c5e07f1d6d86f9f" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-mint">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-f2cdcd35d4.png" loading="eager" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Sumit Sharma"}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Navdeep Thakur on Upwork" href="https://www.upwork.com/freelancers/~01b50c870c9dba308c" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-blue">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-0683569441.png" loading="eager" sizes="115px" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Navdeep Thakur"}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Deeksha V. on Upwork" href="https://www.upwork.com/freelancers/~01813a5f744f1b3c14" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-pink">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-d77f840fb4.png" loading="eager" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Deeksha V."}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Mandeep Thakur on Upwork" href="https://www.upwork.com/freelancers/~01ec68a0a825b08cb4" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-yellow">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div aria-hidden="true" className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nr-staff-portrait-ef6b8aa8da.png" loading="eager" sizes="115px" alt="" className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Mandeep Thakur"}
            </h2>
            <p className="nr-staff-member-role">
              {"Shopify Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Kamal Preet S. on Upwork" href="https://www.upwork.com/freelancers/~01952387f082461d07" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-mint">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/kamal-preet-s-fe9bab2f59.png" loading="eager" sizes="115px" alt="Kamal Preet S." className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Kamal Preet S."}
            </h2>
            <p className="nr-staff-member-role">
              {"Kajabi & Wix Development"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
          <a aria-label="View Nisha R. on Upwork" href="https://www.upwork.com/freelancers/~01b84e4655c5e188dd" rel="noopener" className="nr-staff-profile-card w-inline-block">
            <div className="nr-staff-cover-lavender">
              <div className="nr-staff-cover-left-ring">

              </div>
              <div className="nr-staff-cover-right-ring">

              </div>
            </div>
            <div className="nr-staff-badge-clip">
              <div className="nr-staff-clip-bar">

              </div>
            </div>
            <div className="nr-staff-photo-frame">
              <img src="/images/our-staff/nisha-r-351265482f.png" loading="eager" alt="Nisha R." className="nr-staff-portrait" />
            </div>
            <h2 className="nr-staff-member-name">
              {"Nisha R."}
            </h2>
            <p className="nr-staff-member-role">
              {"Digital Marketing & SEO"}
            </p>
            <div className="nr-staff-profile-link">
              {"View Upwork Profile "}
              <span aria-hidden="true" className="nr-staff-link-arrow">
                <DirectionIcon angle={-45} />
              </span>
            </div>
          </a>
        </section>
        <section className="nr-staff-contact-panel">
          <div className="nr-staff-project-copy">
            <h2 className="nr-staff-contact-heading">
              {"Let's Build "}
              <span className="nr-staff-contact-highlight">
                {"Something Together"}
              </span>
            </h2>
            <p className="nr-staff-contact-description">
              {"Have a website project, an eCommerce idea or an existing store that needs improvement?"}
            </p>
            <p className="nr-staff-contact-description">
              {"Connect with Kaswebtech Solutions to discuss your requirements and explore how our team can help."}
            </p>
          </div>
          <div className="nr-staff-project-actions">
            <Link className="nr-staff-contact-button" to="/contact-us#k3-full-name">
              {"Start Your Project "}
              <DirectionIcon angle={-45} />
            </Link>
            <Link className="nr-staff-team-contact" to="/contact-us">
              {"Contact Our Team"}
            </Link>
          </div>
        </section>
      </div>
    </div>
    </>
  )
}
