import FaqSection from '../components/ui/FaqSection.jsx'
import { shopifyAppsFaqs } from '../data/faqs.js'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { SwiperSlide } from 'swiper/react'
import { CarouselProvider, ReferenceCarousel, CarouselPagination, useReferenceCarousels } from '../components/ui/ReferenceCarousel.jsx'
import '../styles/pages/apps.css'

const apps = [
  {
    "category": "4",
    "text": "5.0Post Purchase Feedback ToolCollect feedback after checkout.View Details →View on Shopify"
  },
  {
    "category": "4",
    "text": "5.0Trust ReviewShow shoppers customer reviews.View Details →View on Shopify"
  },
  {
    "category": "2",
    "text": "5.0WishkeeperLet shoppers save products for later.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "Pre Order ManagerTake orders ahead of a restock.View Details →View on Shopify"
  },
  {
    "category": "1",
    "text": "5.0Bundle KitLet customers build product bundles.View Details →View on Shopify"
  },
  {
    "category": "2",
    "text": "Findora — Store LocatorHelp shoppers find your nearest store.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "5.0Smart SubscriptionsOffer recurring orders.View Details →View on Shopify"
  },
  {
    "category": "1",
    "text": "5.0Smart Upsellify ProSuggest add-ons to an order.View Details →View on Shopify"
  },
  {
    "category": "1",
    "text": "CartPulseSend reminders about abandoned carts.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "StockPingNotify customers when items return.View Details →View on Shopify"
  },
  {
    "category": "4",
    "text": "Smart FormlyBuild forms with custom fields.View Details →View on Shopify"
  },
  {
    "category": "1",
    "text": "SmartSavingsSet up discounts for your store.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "VaultWalletManage refunds and store credit.View Details →View on Shopify"
  },
  {
    "category": "4",
    "text": "B2BridgeHandle wholesale registrations.View Details →View on Shopify"
  },
  {
    "category": "2",
    "text": "Nest GalleryDisplay product photos in a slider.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "Smart TermguardCollect agreement to checkout terms.View Details →View on Shopify"
  },
  {
    "category": "2",
    "text": "Smart Variants ProOrganize product options and variants.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "5.0OrderNotify WhatsAppSend order updates on WhatsApp.View Details →View on Shopify"
  },
  {
    "category": "2",
    "text": "5.0Insta-GalleryDisplay your Instagram gallery.View Details →View on Shopify"
  },
  {
    "category": "3",
    "text": "Return FlowManage customer returns.View Details →View on Shopify"
  }
]

export function AppsPageContent() {
  const [category, setCategory] = useState("0")
  const [query, setQuery] = useState("")
  const [limit, setLimit] = useState(6)
  const selectCategory = (value) => { setCategory(value); setLimit(6) }
  const matchingApps = apps.map((app, index) => ({ ...app, index })).filter((app) => (category === "0" || app.category === category) && app.text.toLowerCase().includes(query.trim().toLowerCase()))
  const visibleApps = new Set(matchingApps.slice(0, limit).map((app) => app.index))
  const { moveCarousel } = useReferenceCarousels()
  return (
    <>
    <div id="main" className="nr-apps-page">
      <section className="nr-apps-hero">
        <div className="nr-apps-hero-copy">
          <h1 className="nr-apps-title">
            {"Shopify Apps Built to Simplify Store "}
            <span className="nr-apps-accent">
              {"Management and Growth"}
            </span>
          </h1>
          <p className="nr-apps-copy">
            {"Discover practical Shopify apps from Kaswebtech Solutions, designed to help merchants streamline store operations, improve customer experiences and manage everyday eCommerce tasks more efficiently."}
          </p>
          <p className="nr-apps-copy">
            {"From customer reviews and product discovery to inventory alerts, subscriptions and order management, our apps help address common challenges faced by online store owners."}
          </p>
          <div className="nr-apps-stats">
            <div className="nr-apps-stat">
              <div className="nr-apps-stat-value">
                {"13+"}
              </div>
              <div className="nr-apps-stat-label">
                {"Shopify Apps Published"}
              </div>
            </div>
            <div className="nr-apps-stat">
              <div className="nr-apps-stat-value">
                {"100K+"}
              </div>
              <div className="nr-apps-stat-label">
                {"Active Installations"}
              </div>
            </div>
            <div className="nr-apps-stat">
              <div className="nr-apps-stat-value">
                {"4.9★"}
              </div>
              <div className="nr-apps-stat-label">
                {"Average User Rating"}
              </div>
            </div>
          </div>
          <a href="#apps" className="nr-apps-button">
            {"Explore Our Apps "}
            <DirectionIcon angle={90} />
          </a>
        </div>
        <div aria-hidden="true" className="nr-apps-group">
          <div className="nr-apps-orbit">

          </div>
          <div className="nr-apps-halo">

          </div>
          <svg viewBox="0 0 100 100" className="nr-apps-bag nr-apps-bag">
            <path d="M29 39C33 3 64 -4 65 34M40 36C43 0 72 3 73 29" fill="none" stroke="var(--color-appspage-surface)" strokeWidth="4">

            </path>
            <path fill="var(--color-appspage-surface-2)" d="M17 31L68 17 80 23 91 88 65 94 8 83Z">

            </path>
            <path fill="var(--color-appspage-surface-3)" d="M68 17L80 23 91 88 65 94Z">

            </path>
            <path fill="var(--color-white)" d="M55 37L51 49C37 42 32 52 43 57C60 68 43 90 22 76L25 66C42 78 41 67 32 61C19 51 35 29 55 37">

            </path>
          </svg>
          <div className="nr-apps-satellite-reviews">
            <img src="/images/apps/nr-apps-tile-31014fdff6.webp" loading="eager" sizes="(max-width: 479px) 12vw, (max-width: 767px) 48px, (max-width: 991px) 61px, (max-width: 1439px) 6vw, 86px" alt="" className="nr-apps-tile" />
          </div>
          <div className="nr-apps-satellite-stock">
            <img src="/images/apps/nr-apps-tile-6c7ca59102.webp" loading="eager" sizes="(max-width: 479px) 13vw, (max-width: 767px) 53px, (max-width: 991px) 9vw, (max-width: 1439px) 7vw, 95px" alt="" className="nr-apps-tile" />
          </div>
          <div className="nr-apps-satellite-wishlist">
            <img src="/images/apps/nr-apps-tile-1c007f7c4e.png" loading="eager" alt="" className="nr-apps-tile" />
          </div>
          <div className="nr-apps-satellite-bundles">
            <img src="/images/apps/nr-apps-tile-bbe31e93a2.png" loading="eager" sizes="(max-width: 479px) 13vw, (max-width: 767px) 49px, (max-width: 991px) 63px, (max-width: 1439px) 6vw, 88px" alt="" className="nr-apps-tile" />
          </div>
          <div className="nr-apps-satellite-cart">
            <img src="/images/apps/nr-apps-tile-bb2af34983.avif" loading="eager" alt="" className="nr-apps-tile" />
          </div>
          <div className="nr-apps-satellite-forms">
            <img src="/images/apps/nr-apps-tile-1726c8f007.webp" loading="eager" sizes="(max-width: 479px) 13vw, (max-width: 767px) 50px, (max-width: 991px) 64px, (max-width: 1439px) 7vw, 91px" alt="" className="nr-apps-tile" />
          </div>
        </div>
      </section>
      <section id="apps" className="nr-apps-catalog">
        <h2 className="nr-apps-heading">
          {"Explore Our "}
          <span className="nr-apps-accent">
            {"Shopify Apps"}
          </span>
        </h2>
        <p className="nr-apps-subtitle">
          {"Find tools designed to support different parts of your eCommerce business. Choose the apps that match your store's needs and explore their features on the Shopify App Store."}
        </p>
        <div className="nr-apps-bar">
          <div className="nr-apps-filters">
            <button data-group="0" className="nr-apps-filter" type="button" aria-pressed={category === "0"} onClick={() => selectCategory("0")}>
              {"All apps"}
            </button>
            <button data-group="1" className="nr-apps-filter" type="button" aria-pressed={category === "1"} onClick={() => selectCategory("1")}>
              {"Sales"}
            </button>
            <button data-group="2" className="nr-apps-filter" type="button" aria-pressed={category === "2"} onClick={() => selectCategory("2")}>
              {"Storefront"}
            </button>
            <button data-group="3" className="nr-apps-filter" type="button" aria-pressed={category === "3"} onClick={() => selectCategory("3")}>
              {"Orders"}
            </button>
            <button data-group="4" className="nr-apps-filter" type="button" aria-pressed={category === "4"} onClick={() => selectCategory("4")}>
              {"Customer care"}
            </button>
          </div>
          <div className="nr-apps-search">
            <svg width="19" height="19" viewBox="0 0 24 24" stroke="var(--color-appspage-surface-4)" fill="none" strokeWidth="2" className="nr-apps-lens nr-apps-lens">
              <circle cx="10" cy="10" r="7">

              </circle>
              <path d="M15 15L22 22">

              </path>
            </svg>
            <div className="nr-apps-search-form w-form">
              <form method="get" name="" data-name="Html Form" onSubmit={(event) => event.preventDefault()}>
                <input className="nr-apps-query w-input" maxLength="256" name="field" data-name="Field" aria-label="Search apps" placeholder="Search apps" type="search" id="field" value={query} onChange={(event) => { setQuery(event.target.value); setLimit(6) }} />
              </form>
              <div className="w-form-done">
                <div>
                  {"Thank you! Your submission has been received!"}
                </div>
              </div>
              <div className="w-form-fail">
                <div>
                  {"Oops! Something went wrong while submitting the form."}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="nr-apps-cards">
          <div data-cat="4" className="nr-apps-card nr-apps-lavender" hidden={!visibleApps.has(0)}>
            <img src="/images/apps/nr-apps-icon-ff2f5985db.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Post Purchase Feedback Tool"}
            </h3>
            <p className="nr-apps-copy">
              {"Collect feedback after checkout."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Post Purchase Feedback Tool" to="/post-purchase-feedback-tool" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Post Purchase Feedback Tool on Shopify" href="https://apps.shopify.com/feedback-tool" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="4" className="nr-apps-card nr-apps-mint" hidden={!visibleApps.has(1)}>
            <img src="/images/apps/nr-apps-tile-31014fdff6.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Trust Review"}
            </h3>
            <p className="nr-apps-copy">
              {"Show shoppers customer reviews."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Trust Review" to="/trust-review" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Trust Review on Shopify" href="https://apps.shopify.com/trust-reviews" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="2" className="nr-apps-card nr-apps-peach" hidden={!visibleApps.has(2)}>
            <img src="/images/apps/nr-apps-tile-1c007f7c4e.png" loading="eager" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Wishkeeper"}
            </h3>
            <p className="nr-apps-copy">
              {"Let shoppers save products for later."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Wishkeeper" to="/wishkeeper" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Wishkeeper on Shopify" href="https://apps.shopify.com/wishkeeper" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-sky" hidden={!visibleApps.has(3)}>
            <img src="/images/apps/nr-apps-icon-16b91d1b6a.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Pre Order Manager"}
            </h3>
            <p className="nr-apps-copy">
              {"Take orders ahead of a restock."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Pre Order Manager" to="/pre-order-manager" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Pre Order Manager on Shopify" href="https://apps.shopify.com/preorder-manager-2" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="1" className="nr-apps-card nr-apps-rose" hidden={!visibleApps.has(4)}>
            <img src="/images/apps/nr-apps-tile-bbe31e93a2.png" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Bundle Kit"}
            </h3>
            <p className="nr-apps-copy">
              {"Let customers build product bundles."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Bundle Kit" to="/bundle-kit" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Bundle Kit on Shopify" href="https://apps.shopify.com/bundle-kit-1" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="2" className="nr-apps-card nr-apps-lemon" hidden={!visibleApps.has(5)}>
            <img src="/images/apps/nr-apps-icon-d7800bd446.png" loading="eager" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Findora — Store Locator"}
            </h3>
            <p className="nr-apps-copy">
              {"Help shoppers find your nearest store."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Findora — Store Locator" to="/findora-store-locator" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Findora — Store Locator on Shopify" href="https://apps.shopify.com/convobridge" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-lavender" hidden={!visibleApps.has(6)}>
            <img src="/images/apps/nr-apps-icon-0dac63f80a.avif" loading="eager" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Smart Subscriptions"}
            </h3>
            <p className="nr-apps-copy">
              {"Offer recurring orders."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Smart Subscriptions" to="/smart-subscriptions" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Smart Subscriptions on Shopify" href="https://apps.shopify.com/kas-subscription" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="1" className="nr-apps-card nr-apps-mint" hidden={!visibleApps.has(7)}>
            <img src="/images/apps/nr-apps-icon-a604a8f2b7.png" loading="eager" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Smart Upsellify Pro"}
            </h3>
            <p className="nr-apps-copy">
              {"Suggest add-ons to an order."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Smart Upsellify Pro" to="/smart-upsellify-pro" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Smart Upsellify Pro on Shopify" href="https://apps.shopify.com/upsellify-4" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="1" className="nr-apps-card nr-apps-peach" hidden={!visibleApps.has(8)}>
            <img src="/images/apps/nr-apps-tile-bb2af34983.avif" loading="eager" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"CartPulse"}
            </h3>
            <p className="nr-apps-copy">
              {"Send reminders about abandoned carts."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for CartPulse" to="/cartpulse" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View CartPulse on Shopify" href="https://apps.shopify.com/cartpulse-1" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-sky" hidden={!visibleApps.has(9)}>
            <img src="/images/apps/nr-apps-tile-6c7ca59102.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"StockPing"}
            </h3>
            <p className="nr-apps-copy">
              {"Notify customers when items return."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for StockPing" to="/stockping" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View StockPing on Shopify" href="https://apps.shopify.com/stockping-2" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="4" className="nr-apps-card nr-apps-rose" hidden={!visibleApps.has(10)}>
            <img src="/images/apps/nr-apps-tile-1726c8f007.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Smart Formly"}
            </h3>
            <p className="nr-apps-copy">
              {"Build forms with custom fields."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Smart Formly" to="/smart-formly-form-builder" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Smart Formly on Shopify" href="https://apps.shopify.com/smartformly" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="1" className="nr-apps-card nr-apps-lemon" hidden={!visibleApps.has(11)}>
            <img src="/images/apps/nr-apps-icon-7c3b1dd3ed.avif" loading="eager" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"SmartSavings"}
            </h3>
            <p className="nr-apps-copy">
              {"Set up discounts for your store."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for SmartSavings" to="/smart-savings" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View SmartSavings on Shopify" href="https://apps.shopify.com/smartsavings" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-lavender" hidden={!visibleApps.has(12)}>
            <img src="/images/apps/nr-apps-icon-090fe1e1b6.png" loading="eager" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"VaultWallet"}
            </h3>
            <p className="nr-apps-copy">
              {"Manage refunds and store credit."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for VaultWallet" to="/vault-wallet" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View VaultWallet on Shopify" href="https://apps.shopify.com/vault-wallet" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="4" className="nr-apps-card nr-apps-mint" hidden={!visibleApps.has(13)}>
            <img src="/images/apps/nr-apps-icon-47ea902d5c.png" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"B2Bridge"}
            </h3>
            <p className="nr-apps-copy">
              {"Handle wholesale registrations."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for B2Bridge" to="/b2-bridge" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View B2Bridge on Shopify" href="https://apps.shopify.com/b2bridge" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="2" className="nr-apps-card nr-apps-peach" hidden={!visibleApps.has(14)}>
            <img src="/images/apps/nr-apps-icon-33ea61218b.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Nest Gallery"}
            </h3>
            <p className="nr-apps-copy">
              {"Display product photos in a slider."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Nest Gallery" to="/nest-gallery" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Nest Gallery on Shopify" href="https://apps.shopify.com/nestgallery" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-sky" hidden={!visibleApps.has(15)}>
            <img src="/images/apps/nr-apps-icon-c5bea31ef2.png" loading="eager" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Smart Termguard"}
            </h3>
            <p className="nr-apps-copy">
              {"Collect agreement to checkout terms."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Smart Termguard" to="/smart-termguard" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Smart Termguard on Shopify" href="https://apps.shopify.com/checkout-consent" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="2" className="nr-apps-card nr-apps-rose" hidden={!visibleApps.has(16)}>
            <img src="/images/apps/nr-apps-icon-2a823b26e8.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Smart Variants Pro"}
            </h3>
            <p className="nr-apps-copy">
              {"Organize product options and variants."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Smart Variants Pro" to="/smart-variants-pro" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Smart Variants Pro on Shopify" href="https://apps.shopify.com/smart-variants-pro" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-lemon" hidden={!visibleApps.has(17)}>
            <img src="/images/apps/nr-apps-icon-610896a50a.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"OrderNotify WhatsApp"}
            </h3>
            <p className="nr-apps-copy">
              {"Send order updates on WhatsApp."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for OrderNotify WhatsApp" to="/ordernotify-whatsapp" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View OrderNotify WhatsApp on Shopify" href="https://apps.shopify.com/orderping-2" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="2" className="nr-apps-card nr-apps-lavender" hidden={!visibleApps.has(18)}>
            <img src="/images/apps/nr-apps-icon-8737c43dac.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <div className="nr-apps-rating">
              <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" className="nr-apps-rating-star nr-apps-rating-star">
                <path d="M12 2L15.1 8.4L22 9.4L17 14.3L18.2 21.2L12 18L5.8 21.2L7 14.3L2 9.4L8.9 8.4Z" fill="var(--color-appspage-surface-5)" stroke="var(--color-appspage-surface-6)" strokeWidth="1.6" strokeLinejoin="round">

                </path>
              </svg>
              <span className="nr-apps-rating-score">
                {"5.0"}
              </span>
            </div>
            <h3 className="nr-apps-app-name">
              {"Insta-Gallery"}
            </h3>
            <p className="nr-apps-copy">
              {"Display your Instagram gallery."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Insta-Gallery" to="/insta-gallery" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Insta-Gallery on Shopify" href="https://apps.shopify.com/instagallery" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
          <div data-cat="3" className="nr-apps-card nr-apps-mint" hidden={!visibleApps.has(19)}>
            <img src="/images/apps/nr-apps-icon-9854f38d20.webp" loading="eager" sizes="(max-width: 479px) 44vw, 64px" alt="" className="nr-apps-icon" />
            <h3 className="nr-apps-app-name">
              {"Return Flow"}
            </h3>
            <p className="nr-apps-copy">
              {"Manage customer returns."}
            </p>
            <div className="nr-apps-view">
              <Link aria-label="View details for Return Flow" to="/return-flow" className="nr-apps-details-link">
                {"View Details "}
                <DirectionIcon angle={0} />
              </Link>
              <a aria-label="View Return Flow on Shopify" href="https://apps.shopify.com/returnflow-3" rel="noopener noreferrer" className="nr-apps-store-link" target="_blank">
                {"View on Shopify"}
              </a>
            </div>
          </div>
        </div>
        <p role="status" className="nr-apps-empty" hidden={matchingApps.length > 0}>
          {"No matches. Try a different search or category."}
        </p>
        <button className="nr-apps-more" type="button" hidden={matchingApps.length <= limit} onClick={() => setLimit((value) => value + 6)}>
          {"Show More"}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="nr-apps-more-arrow nr-apps-more-arrow">
            <path d="M12 4v16M5 13l7 7 7-7" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">

            </path>
          </svg>
        </button>
      </section>
      <section className="nr-apps-services">
        <div className="nr-apps-service-intro">
          <h2 className="nr-apps-service-heading">
            {"Shopify App "}
            <span className="nr-apps-accent">
              {"Development Services"}
            </span>
          </h2>
          <p className="nr-apps-service-summary">
            {"Need an app designed around your business requirements? Kaswebtech Solutions provides Shopify app development services for merchants, entrepreneurs and eCommerce businesses."}
          </p>
        </div>
        <ReferenceCarousel id="app-services" variant="apps" className={"nr-apps-service-grid"}>
          <SwiperSlide>
            <article className="nr-apps-service-tile">
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="nr-apps-service-symbol nr-apps-service-symbol">
                <rect width="48" height="48" rx="14" fill="var(--color-surface-lavender)">

                </rect>
                <path transform="translate(11 11) scale(1.083)" d="M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16" fill="none" stroke="var(--color-appspage-surface-7)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
              <h3 className="nr-apps-service-title">
                {"Custom Shopify App Development"}
              </h3>
              <p className="nr-apps-service-summary">
                {"We develop custom applications around your store's workflows, business rules and operational requirements."}
              </p>
            </article>
          </SwiperSlide>
          <SwiperSlide>
            <article className="nr-apps-service-tile">
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="nr-apps-service-symbol nr-apps-service-symbol">
                <rect width="48" height="48" rx="14" fill="var(--color-appspage-surface-8)">

                </rect>
                <path transform="translate(11 11) scale(1.083)" d="M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z" fill="none" stroke="var(--color-appspage-surface-9)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
              <h3 className="nr-apps-service-title">
                {"Public App Development"}
              </h3>
              <p className="nr-apps-service-summary">
                {"Build applications intended for distribution through the Shopify App Store, from initial planning and development to testing and launch."}
              </p>
            </article>
          </SwiperSlide>
          <SwiperSlide>
            <article className="nr-apps-service-tile">
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="nr-apps-service-symbol nr-apps-service-symbol">
                <rect width="48" height="48" rx="14" fill="var(--color-appspage-surface-10)">

                </rect>
                <path transform="translate(11 11) scale(1.083)" d="M6 10h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2ZM7 10V7a5 5 0 0 1 10 0v3M12 15v2" fill="none" stroke="var(--color-appspage-surface-11)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
              <h3 className="nr-apps-service-title">
                {"Private App Solutions"}
              </h3>
              <p className="nr-apps-service-summary">
                {"Create tailored applications for internal business processes, store management and specialized operational needs."}
              </p>
            </article>
          </SwiperSlide>
          <SwiperSlide>
            <article className="nr-apps-service-tile">
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="nr-apps-service-symbol nr-apps-service-symbol">
                <rect width="48" height="48" rx="14" fill="var(--color-apps-sky-surface)">

                </rect>
                <path transform="translate(11 11) scale(1.083)" d="M9 15l6-6M10 6l2-2a5.66 5.66 0 0 1 8 8l-2 2M6 10l-2 2a5.66 5.66 0 0 0 8 8l2-2" fill="none" stroke="var(--color-appspage-surface-12)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
              <h3 className="nr-apps-service-title">
                {"Shopify API Integrations"}
              </h3>
              <p className="nr-apps-service-summary">
                {"Connect your store with external platforms and business systems such as CRM, ERP, payment, shipping and other supported services."}
              </p>
            </article>
          </SwiperSlide>
          <SwiperSlide>
            <article className="nr-apps-service-tile">
              <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true" className="nr-apps-service-symbol nr-apps-service-symbol">
                <rect width="48" height="48" rx="14" fill="var(--color-apps-rose-surface)">

                </rect>
                <path transform="translate(11 11) scale(1.083)" d="M3 14v-3a9 9 0 0 1 18 0v5a5 5 0 0 1-5 5h-4M3 12h4v6H5a2 2 0 0 1-2-2v-4ZM21 12h-4v6h3M11 21h2" fill="none" stroke="var(--color-appspage-surface-13)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
              <h3 className="nr-apps-service-title">
                {"App Maintenance and Support"}
              </h3>
              <p className="nr-apps-service-summary">
                {"Keep your application updated with technical maintenance, bug fixes, compatibility checks and performance improvements."}
              </p>
            </article>
          </SwiperSlide>
        </ReferenceCarousel>
        <div className="nr-service-controls">
          <button aria-label="Previous service" type="button" className="nr-service-arrow w-button" onClick={() => moveCarousel("app-services", "previous")}>
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H4m7-7-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

              </path>
            </svg>
          </button>
          <button aria-label="Next service" type="button" className="nr-service-arrow w-button" onClick={() => moveCarousel("app-services", "next")}>
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">

              </path>
            </svg>
          </button>
        </div>
      </section>
      <section className="nr-apps-why">
        <div className="nr-apps-left">
          <h2 className="nr-apps-heading">
            {"Why Choose Kaswebtech Solutions for "}
            <span className="nr-apps-accent">
              {"App Development?"}
            </span>
          </h2>
        </div>
        <div className="nr-apps-right">
          <div className="nr-apps-reason">
            <span className="nr-apps-check">
              {"✓"}
            </span>
            <span>
              <strong>
                {"Business-focused development:"}
              </strong>
              {" Solutions built around your actual operational needs."}
            </span>
          </div>
          <div className="nr-apps-reason">
            <span className="nr-apps-check">
              {"✓"}
            </span>
            <span>
              <strong>
                {"Practical functionality:"}
              </strong>
              {" Features designed to solve specific eCommerce challenges."}
            </span>
          </div>
          <div className="nr-apps-reason">
            <span className="nr-apps-check">
              {"✓"}
            </span>
            <span>
              <strong>
                {"Connected systems:"}
              </strong>
              {" Integrations that help streamline business workflows."}
            </span>
          </div>
          <div className="nr-apps-reason">
            <span className="nr-apps-check">
              {"✓"}
            </span>
            <span>
              <strong>
                {"Scalable architecture:"}
              </strong>
              {" Development planned with future requirements in mind."}
            </span>
          </div>
          <div className="nr-apps-reason">
            <span className="nr-apps-check">
              {"✓"}
            </span>
            <span>
              <strong>
                {"Ongoing assistance:"}
              </strong>
              {" Technical support and maintenance as agreed."}
            </span>
          </div>
        </div>
      </section>
      <FaqSection
        id="apps-faq"
        headingId="nr-faq-heading"
        title="Frequently Asked "
        highlight="Questions"
        items={shopifyAppsFaqs}
      />
      <section className="nr-apps-cta">
        <h2 className="nr-apps-cta-title">
          {"Have an Idea for a "}
          <span className="nr-apps-peach-text">
            {"Shopify App?"}
          </span>
        </h2>
        <p className="nr-apps-cta-copy">
          {"Turn your app idea into a practical digital solution with Kaswebtech Solutions. Whether you need a custom application, a business integration or a new app for the Shopify App Store, our team can help you plan and develop it."}
        </p>
        <div className="nr-apps-actions">
          <Link className="nr-apps-button" to="/contact-us#k3-full-name">
            {"Discuss Your App Project "}
            <DirectionIcon angle={-45} />
          </Link>
          <Link className="nr-apps-secondary" to="/contact-us">
            {"Contact Our Team"}
          </Link>
        </div>
      </section>
    </div>
    </>
  )
}

export default function AppsPage() {
  return <CarouselProvider><AppsPageContent /></CarouselProvider>
}
