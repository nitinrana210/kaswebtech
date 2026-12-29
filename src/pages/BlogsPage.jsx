import { useState } from 'react'
import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import '../styles/pages/blogs.css'
import { Swiper, SwiperSlide } from 'swiper/react'

const posts = [
  {
    "title": "AI-Driven Content Strategy: Improve SEO, AI Visibility & Organic Traffic",
    "topic": "Web Design",
    "summary": "Discover how AI-driven content strategies improve keyword research, SEO performance and AI search visibility while attracting relevant organic traffic.",
    "image": "/images/blogs/red-neon-lights-in-abstract-geometric-pattern-b6b50c7de0.webp",
    "url": "/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic"
  }
]

export default function BlogsPage() {
  const [topic, setTopic] = useState("All")
  const [query, setQuery] = useState("")
  const visiblePosts = new Set(posts.map((post, index) => ({ ...post, index })).filter((post) => (topic === "All" || post.topic === topic) && `${post.title} ${post.summary} ${post.topic}`.toLowerCase().includes(query.trim().toLowerCase())).map((post) => post.index))
  return (
    <>
    <section className="nr-blog-top">
      <div className="nr-blog-shell">
        <div className="nr-blog-intro">
          <h1 className="nr-blog-heading">
            {"Our "}
            <span className="nr-blog-accent">
              {"Blog"}
            </span>
          </h1>
          <p className="nr-blog-description">
            {"Design ideas and practical advice for building websites that work better for people."}
          </p>
        </div>
        <Swiper className="nr-blog-hero-slider" slidesPerView={1}><SwiperSlide>
        <div aria-label="Featured articles" className="nr-blog-feature">
          <div className="nr-blog-copy">
            <div className="nr-blog-label">
              <span className="nr-blog-dot">

              </span>
              {"Featured article"}
            </div>
            <h2 aria-live="polite" className="nr-blog-headline">
              {"AI-Driven Content Strategy: Improve SEO, AI Visibility & Organic Traffic"}
            </h2>
            <p className="nr-blog-lead">
              {"Discover how AI-driven content strategies improve keyword research, SEO performance and AI search visibility while attracting relevant organic traffic."}
            </p>
            <Link to="/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic" className="nr-blog-read w-inline-block">
              {"Read Article"}
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-blog-arrow nr-blog-arrow">
                <path d="M5 19L19 5M5 5H19V19">

                </path>
              </svg>
            </Link>
            <div className="nr-blog-controls">
              <button aria-label="Previous article" className="nr-blog-prev w-inline-block" aria-disabled="true" tabIndex="-1" style={{"opacity": ".45", "pointerEvents": "none"}} type="button">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-blog-arrow nr-blog-arrow">
                  <path d="M21 12H3M10 5L3 12L10 19">

                  </path>
                </svg>
              </button>
              <div className="nr-blog-track">
                <div className="nr-blog-progress" style={{"width": "100%"}}>

                </div>
              </div>
              <div className="nr-blog-counter">
                {"01 / 01"}
              </div>
              <button aria-label="Next article" className="nr-blog-next w-inline-block" aria-disabled="true" tabIndex="-1" style={{"opacity": ".45", "pointerEvents": "none"}} type="button">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-blog-arrow nr-blog-arrow">
                  <path d="M3 12H21M14 5L21 12L14 19">

                  </path>
                </svg>
              </button>
            </div>
          </div>
          <Link aria-label={posts[0].title} to="/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic" className="nr-blog-cover w-inline-block">
            <img src="/images/blogs/red-neon-lights-in-abstract-geometric-pattern-b6b50c7de0.webp" loading="eager" sizes="(max-width: 479px) 86vw, (max-width: 767px) 88vw, (max-width: 1439px) 44vw, 584px" alt="AI-Driven Content Strategy: Improve SEO, AI Visibility & Organic Traffic" className="nr-blog-photo" />
          </Link>
        </div>
        </SwiperSlide></Swiper>
      </div>
    </section>
    <section className="nr-blog-library">
      <div className="w-layout-blockcontainer nr-blog-container w-container">
        <div className="nr-blog-tools">
          <div className="nr-blog-toolbar">
            <h2 className="nr-blog-subheading">
              {"Explore "}
              <span className="nr-blog-accent">
                {"Articles"}
              </span>
            </h2>
            <div className="nr-blog-search w-form">
              <form method="get" name="" data-name="Html Form" onSubmit={(event) => event.preventDefault()}>
                <svg width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" className="nr-blog-arrow nr-blog-arrow">
                  <circle cx="10" cy="10" r="7">

                  </circle>
                  <path d="M15 15l6 6">

                  </path>
                </svg>
                <input className="nr-blog-query w-input" maxLength="256" name="field-2" data-name="Field 2" aria-label="Search articles" placeholder="Search articles" type="search" id="field-2" value={query} onChange={(event) => setQuery(event.target.value)} />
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
          <div className="nr-blog-filters">
            <button className="nr-blog-filter" type="button" aria-pressed={topic === "All"} onClick={() => setTopic("All")}>
              {"All"}
            </button>
            <button className="nr-blog-filter" type="button" aria-pressed={topic === "Web Design"} onClick={() => setTopic("Web Design")}>
              {"Web Design"}
            </button>
            <button className="nr-blog-filter" type="button" aria-pressed={topic === "Design Trends"} onClick={() => setTopic("Design Trends")}>
              {"Design Trends"}
            </button>
            <button className="nr-blog-filter" type="button" aria-pressed={topic === "Responsive Design"} onClick={() => setTopic("Responsive Design")}>
              {"Responsive Design"}
            </button>
            <button className="nr-blog-filter" type="button" aria-pressed={topic === "UX Design"} onClick={() => setTopic("UX Design")}>
              {"UX Design"}
            </button>
          </div>
          <div role="status" className="nr-blog-empty" hidden={visiblePosts.size > 0}>
            {"No articles found. "}
            <button className="nr-blog-reset" type="button" onClick={() => { setTopic("All"); setQuery("") }}>
              {"Clear search and filters"}
            </button>
          </div>
        </div>
        <div className="nr-blog-collection w-dyn-list">
          <div role="list" className="nr-blog-grid w-dyn-items w-row">
            <div role="listitem" className="nr-blog-item w-dyn-item w-col w-col-4" hidden={!visiblePosts.has(0)}>
              <Link to="/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic" className="nr-blog-card w-inline-block">
                <div className="nr-blog-inside">
                  <img src="/images/blogs/red-neon-lights-in-abstract-geometric-pattern-b6b50c7de0.webp" loading="eager" alt="Red neon lights in abstract geometric pattern" className="nr-blog-image" />
                  <div className="w-layout-vflex nr-blog-body">
                    <p className="nr-blog-date" data-topic="Web Design">
                      {"December 25, 2026"}
                    </p>
                    <h2 className="nr-blog-title">
                      {"AI-Driven Content Strategy: Improve SEO, AI Visibility & Organic Traffic"}
                    </h2>
                    <div className="nr-blog-summary">
                      {"Discover how AI-driven content strategies improve keyword research, SEO performance and AI search visibility while attracting relevant organic traffic."}
                    </div>
                    <div className="nr-blog-more">
                      {"Read Article"}
                      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-blog-read-icon nr-blog-read-icon">
                        <path d="M5 19L19 5M5 5H19V19">

                        </path>
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="nr-blog-news">
      <div>
        <div className="nr-blog-label">
          <span className="nr-blog-dot">

          </span>
          {"Stay connected"}
        </div>
        <h2 className="nr-blog-news-title">
          {"Get the Latest from "}
          <span className="nr-blog-brand">
            {"Kaswebtech Solutions"}
          </span>
        </h2>
      </div>
      <Link className="nr-blog-subscribe w-inline-block" to="/#home-newsletter">
        {"Subscribe to Newsletter"}
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="nr-blog-arrow nr-blog-arrow">
          <path d="M5 19L19 5M5 5H19V19">

          </path>
        </svg>
      </Link>
    </section>
    </>
  )
}
