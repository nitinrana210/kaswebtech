import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const closeMenus = () => { setOpen(false); setServicesOpen(false) }
  useEffect(() => {
    const close = (event) => {
      if (event.type === 'keydown' && event.key !== 'Escape') return
      if (event.type === 'pointerdown' && event.target.closest('.navbar-no-shadow')) return
      closeMenus()
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close) }
  }, [])
  return (
    <div className="navbar-no-shadow">
      <div data-animation="default" data-collapse="medium" data-duration="400" data-easing="ease" data-easing2="ease" role="banner" className="navbar-no-shadow-container w-nav">
        <div className="container-regular">
          <div className="navbar-wrapper">
            <NavLink to="/" className="navbar-brand w-nav-brand">
              <img src="/images/home/kas-webtech-solutions-logo-with-gear-icon-design-ae9ad47d.png" loading="lazy" sizes="(max-width: 479px) 100vw, 150px" alt="Kas Webtech Solutions logo with gear icon design" />
            </NavLink>
            <nav role="navigation" id="main-navigation" className={`nav-menu-wrapper responsive w-nav-menu${open ? ' is-open' : ''}`} onClick={(event) => { if (event.target.closest('a')) closeMenus() }}>
              <ul role="list" className="nav-menu mobilemenu w-list-unstyled">
                <li className="list-item">
                  <NavLink to="/" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Home"}
                  </NavLink>
                </li>
                <li className="list-item nav-point-wrapper">
                  <div data-hover="false" data-delay="0" className="dropdown_list_mega w-dropdown">
                    <button className="dropdown-toggle-9 w-dropdown-toggle" type="button" aria-controls="services-menu" aria-expanded={servicesOpen} onClick={() => setServicesOpen(!servicesOpen)}>
                      <div className="icon-10 w-icon-dropdown-toggle">

                      </div>
                      <div className="nav-link">
                        {"Services"}
                      </div>
                    </button>
                    <nav id="services-menu" className={`mega-menus w-dropdown-list${servicesOpen ? ' w--open' : ''}`}>
                      <div className="mega_menu-div">
                        <div className="submenu_div">
                          <div className="sub-heading-menu">
                            <Link to="/digital-marketing" className="link-block-24 w-inline-block">
                              <div className="mega-heading">
                                {"digital marketing"}
                              </div>
                            </Link>
                          </div>
                          <div className="menu-mega">
                            <Link to="/seo-services" className="nav-link submenu">
                              {"SEO services"}
                            </Link>
                            <Link to="/social-media-services" className="nav-link submenu">
                              {"Social Media Services"}
                            </Link>
                            <Link to="/paid-ads-google-meta" className="nav-link submenu">
                              {"Paid Ads (Google & Meta)"}
                            </Link>
                            <a href="https://kaswebtechsolutions.com/whatsapp-marketing-services" className="nav-link submenu">
                              {"WhatsApp Marketing"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/email-marketing-services" className="nav-link submenu">
                              {"Email Marketing"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/ai-solutions-services" className="nav-link submenu">
                              {"AI Solutions"}
                            </a>
                          </div>
                        </div>
                        <div className="submenu_div">
                          <div className="sub-heading-menu">
                            <a href="https://kaswebtechsolutions.com/website-development-services" className="link-block-24 w-inline-block">
                              <div className="mega-heading">
                                {"Website Development"}
                              </div>
                            </a>
                          </div>
                          <div className="menu-mega">
                            <a href="https://kaswebtechsolutions.com/frontend-development-services" className="nav-link submenu">
                              {"Frontend Development"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/full-stack-development-services" className="nav-link submenu">
                              {"Full-Stack Development"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/shopify-development-services" className="nav-link submenu">
                              {"Shopify Development"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/cms-development-services" className="nav-link submenu">
                              {"CMS Development"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/web-application-services" className="nav-link submenu">
                              {"Web Application"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/api-integration-services" className="nav-link submenu">
                              {"API Integration"}
                            </a>
                          </div>
                        </div>
                        <div className="submenu_div">
                          <div className="sub-heading-menu">
                            <a href="https://kaswebtechsolutions.com/website-designing-services" className="link-block-24 w-inline-block">
                              <div className="mega-heading">
                                {"Website Designing"}
                              </div>
                            </a>
                          </div>
                          <div className="menu-mega">
                            <a href="https://kaswebtechsolutions.com/figma-designing-services" className="nav-link submenu">
                              {"Figma Designing"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/graphics-designing-services" className="nav-link submenu">
                              {"Graphics Designing"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/social-media-post-services" className="nav-link submenu">
                              {"Social Media Post"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/logo-designing-services" className="nav-link submenu">
                              {"Logo Designing"}
                            </a>
                            <a href="https://kaswebtechsolutions.com/brochures-designing-services" className="nav-link submenu">
                              {"Brochures Designing"}
                            </a>
                          </div>
                        </div>
                      </div>
                    </nav>
                  </div>
                </li>
                <li className="list-item">
                  <NavLink to="/portfolio" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Portfolio"}
                  </NavLink>
                </li>
                <li className="list-item">
                  <NavLink to="/our-staff" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Our Staff"}
                  </NavLink>
                </li>
                <li className="list-item">
                  <NavLink to="/about-us" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"About Us"}
                  </NavLink>
                </li>
                <li className="list-item">
                  <NavLink to="/blogs" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Blog"}
                  </NavLink>
                </li>
                <li className="list-item">
                  <NavLink to="/contact-us" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Contact Us"}
                  </NavLink>
                </li>
                <li className="list-item">
                  <NavLink to="/apps" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Apps"}
                  </NavLink>
                </li>
                <li className="list-item last-item">
                  <NavLink to="/industrial-trainings" className={({ isActive }) => `nav-link${isActive ? " w--current" : ""}`}>
                    {"Industrial Trainings"}
                  </NavLink>
                </li>
                <li className="mobile-margin-top-10">
                  <div className="nav-button-wrapper">
                    <Link to="/contact-us" className="button-primary w-button">
                      {"Contact Us"}
                    </Link>
                  </div>
                </li>
              </ul>
            </nav>
            <div className="div-block button-header">
              <div className="w-layout-vflex flex-block-8">
                <Link to="/industrial-trainings" className="link-block-11 w-inline-block">
                  <div className="text-block-4">
                    {"Industrial Trainings"}
                  </div>
                  <img src="/images/home/image-8-f0cfb952.svg" loading="lazy" alt="" className="image-8" />
                </Link>
              </div>
            </div>
            <button className="menu-button w-nav-button" type="button" aria-controls="main-navigation" aria-label="Toggle navigation" aria-expanded={open} onClick={() => { setOpen(!open); setServicesOpen(false) }}>
              <div className="icon-4 menu-icon w-icon-nav-menu">

              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
