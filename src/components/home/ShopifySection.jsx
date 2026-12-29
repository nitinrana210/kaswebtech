import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function ShopifySection() {
  const [active, setActive] = useState(0)
  function moveTab(event, index) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? 2 : (index + (event.key === 'ArrowRight' ? 1 : 2)) % 3
    setActive(next)
    document.getElementById(`shopify-tab-${next}`)?.focus()
  }
  return (
    <section className="nr-shopify-section" id="shopify">
      <div className="nr-studio-container">
        <div className="nr-shopify-panel">
          <div data-current="Tab 1" data-easing="ease" data-duration-in="300" data-duration-out="100" className="nr-shopify-tabs w-tabs">
            <div className="nr-shopify-menu w-tab-menu" role="tablist" aria-label="Shopify design colors">
              <button type="button" role="tab" id="shopify-tab-0" aria-controls="shopify-panel-0" className={`nr-swatch-violet w-inline-block w-tab-link${active === 0 ? " w--current" : ""}`} aria-selected={active === 0} tabIndex={active === 0 ? 0 : -1} onClick={() => setActive(0)} onKeyDown={(event) => moveTab(event, 0)}>
                <div className="nr-shopify-dot-violet">
                  {"violet"}
                </div>
              </button>
              <button type="button" role="tab" id="shopify-tab-1" aria-controls="shopify-panel-1" className={`nr-swatch-orange w-inline-block w-tab-link${active === 1 ? " w--current" : ""}`} aria-selected={active === 1} tabIndex={active === 1 ? 0 : -1} onClick={() => setActive(1)} onKeyDown={(event) => moveTab(event, 1)}>
                <div className="nr-shopify-dot-orange">
                  {"orange"}
                </div>
              </button>
              <button type="button" role="tab" id="shopify-tab-2" aria-controls="shopify-panel-2" className={`nr-swatch-green w-inline-block w-tab-link${active === 2 ? " w--current" : ""}`} aria-selected={active === 2} tabIndex={active === 2 ? 0 : -1} onClick={() => setActive(2)} onKeyDown={(event) => moveTab(event, 2)}>
                <div className="nr-shopify-dot-green">
                  {"green"}
                </div>
              </button>
            </div>
            <div className="nr-shopify-panes w-tab-content">
              <div id="shopify-panel-0" role="tabpanel" aria-labelledby="shopify-tab-0" className={`nr-shopify-pane w-tab-pane${active === 0 ? " w--tab-active" : ""}`}>
                <div className="nr-shopify-wash-violet">
                  <div className="nr-shopify-art-violet">

                  </div>
                </div>
              </div>
              <div id="shopify-panel-1" role="tabpanel" aria-labelledby="shopify-tab-1" className={`nr-shopify-pane w-tab-pane${active === 1 ? " w--tab-active" : ""}`}>
                <div className="nr-shopify-wash-green">
                  <div className="nr-shopify-art-green">

                  </div>
                </div>
              </div>
              <div id="shopify-panel-2" role="tabpanel" aria-labelledby="shopify-tab-2" className={`nr-shopify-pane w-tab-pane${active === 2 ? " w--tab-active" : ""}`}>
                <div className="nr-shopify-wash-orange">
                  <div className="nr-shopify-art-orange">

                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="nr-shopify-copy">
            <h2 className="nr-shopify-heading">
              {"Shopify Stores Designed to "}
              <span className="nr-shopify-highlight">
                {"Convert"}
              </span>
            </h2>
            <p className="nr-shopify-description">
              {"From store setup to custom development, we build Shopify experiences that look great, work flawlessly, and turn visitors into loyal customers."}
            </p>
            <Link to="/contact-us" className="nr-shopify-cta">
              {"Build Your Shopify Store →"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
