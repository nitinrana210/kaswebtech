import FaqSection from '../components/ui/FaqSection.jsx'
import { industrialTrainingFaqs } from '../data/faqs.js'
import { Link } from 'react-router-dom'
import DirectionIcon from '../components/ui/DirectionIcon.jsx'
import { useState, useRef } from 'react'
import { SwiperSlide } from 'swiper/react'
import { CarouselProvider, ReferenceCarousel, CarouselPagination, useReferenceCarousels } from '../components/ui/ReferenceCarousel.jsx'
import '../styles/pages/industrial-trainings.css'

export function IndustrialTrainingsPageContent() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const submitting = useRef(false)

  const submitEnquiry = async (event) => {
    event.preventDefault()
    if (submitting.current) return

    if (!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) {
      setError('Form configuration is missing. Please contact our team.')
      return
    }

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.set('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY)
    formData.set('subject', 'New Industrial Training Enquiry - Kaswebtech Solutions')
    formData.set('from_name', 'Kaswebtech Solutions Website')

    submitting.current = true
    setLoading(true)
    setSuccess(false)
    setError('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      const result = await response.json()
      if (response.ok && result.success) {
        form.reset()
        setSuccess(true)
      } else {
        setError(result.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setError('Unable to submit. Please check your connection and try again.')
    } finally {
      submitting.current = false
      setLoading(false)
    }
  }
  const { moveCarousel } = useReferenceCarousels()
  return (
    <>
    <section className="nr-learn-hero">
      <div className="nr-learn-shell">
        <div className="nr-learn-copy">
          <div className="nr-learn-tag">
            {"Learn · Build · Grow"}
          </div>
          <h1 className="nr-learn-title">
            {"Industrial Training Institute in "}
            <span className="nr-learn-accent">
              {"Mohali & Chandigarh"}
            </span>
          </h1>
          <p className="nr-learn-lead">
            {"Build Practical IT Skills Through Industry-Focused Training"}
          </p>
          <p className="nr-learn-text">
            {"Looking for an industrial training institute in Mohali or Chandigarh to develop practical IT skills? Kaswebtech Solutions offers structured industrial training and internship programmes designed to help students strengthen their technical knowledge and understand professional IT workflows."}
          </p>
          <p className="nr-learn-text">
            {"Whether you need short-term academic training or an extended internship, our programmes provide opportunities to learn through practical assignments, guided activities and project-based experience."}
          </p>
          <div className="nr-learn-row">
            <a href="#training-enquiry" className="nr-learn-action">
              {"Apply for Industrial Training"}
            </a>
            <a href="#training-courses" className="nr-learn-outline">
              {"Explore Our Training Programs"}
            </a>
          </div>
        </div>
        <div className="nr-learn-visual">
          <div className="nr-learn-art">
            <img src="/images/home/kas-training-illustration-of-a-student-coding-on-a-laptop-bb743192.png" loading="eager" sizes="(max-width: 479px) 84vw, (max-width: 767px) 86vw, (max-width: 1439px) 89vw, 501px" alt="KAS training illustration of a student coding on a laptop" className="kas-training-image" />
          </div>
          <div className="nr-learn-metric">
            <span className="nr-learn-count">
              {"1,000+"}
            </span>
            {" Students Trained"}
          </div>
        </div>
      </div>
    </section>
    <section id="training-courses" className="nr-learn-wrap">
      <div className="nr-learn-choose">
        <div className="nr-learn-label">
          {"Choose Your Programme:"}
        </div>
        <a href="#short-training" className="nr-learn-choice">
          {"45 Days Industrial Training Programme"}
        </a>
        <a href="#extended-training" className="nr-learn-choice">
          {"6 Months Internship Programme"}
        </a>
      </div>
      <div className="nr-learn-intro">
        <div className="nr-learn-tag">
          {"Our Training Programs"}
        </div>
        <h2 className="nr-learn-heading">
          {"Explore IT Training Courses Based on Your "}
          <span className="nr-learn-accent">
            {"Career Goals"}
          </span>
        </h2>
        <p className="nr-learn-text">
          {"Kaswebtech Solutions offers specialized IT training for students interested in website development, programming, eCommerce and digital marketing. Each specialization focuses on relevant technical concepts and practical learning activities."}
        </p>
      </div>
      <ReferenceCarousel id="training-courses" variant="training" className={"nr-learn-coursegrid"}>
        <SwiperSlide>
          <div className="nr-learn-course">
            <div className="nr-learn-violet">
              {"Full Stack"}
            </div>
            <h3 className="nr-learn-sub">
              {"Full Stack Development Training"}
            </h3>
            <p className="nr-learn-text">
              {"Learn how complete web applications are developed by understanding both frontend and backend technologies. Explore website interfaces, server-side programming, database management and application functionality."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-course">
            <div className="nr-learn-mint">
              {"Web"}
            </div>
            <h3 className="nr-learn-sub">
              {"Web Development Training"}
            </h3>
            <p className="nr-learn-text">
              {"Develop practical knowledge of website creation, customization and maintenance. Understand how different website components work together to create responsive and functional digital experiences."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-course">
            <div className="nr-learn-sky">
              {"Frontend"}
            </div>
            <h3 className="nr-learn-sub">
              {"Frontend Development Training"}
            </h3>
            <p className="nr-learn-text">
              {"Learn to create responsive and interactive website interfaces. Understand how frontend technologies are used to improve website appearance, usability and user experience."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-course">
            <div className="nr-learn-pink">
              {"Backend"}
            </div>
            <h3 className="nr-learn-sub">
              {"Backend Development Training"}
            </h3>
            <p className="nr-learn-text">
              {"Understand the technology behind website functionality and application operations. Learn how server-side programming, databases and APIs work together to manage information and support digital applications."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-wide">
            <div className="nr-learn-peach">
              {"Marketing"}
            </div>
            <h3 className="nr-learn-sub">
              {"Digital Marketing & SEO Training"}
            </h3>
            <p className="nr-learn-text">
              {"Understand how businesses improve online visibility, attract relevant audiences and generate website traffic. Explore search engine optimization and digital marketing activities through practical learning."}
            </p>
          </div>
        </SwiperSlide>
      </ReferenceCarousel>
      <div className="nr-learn-row">
        <a href="#programme-options" className="nr-learn-action">
          {"Explore Our Training Programs"}
        </a>
        <div className="nr-course-controls">
          <button aria-label="Previous course" type="button" className="nr-course-previous w-button" onClick={() => moveCarousel("training-courses", "previous")}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 12H4m7-7-7 7 7 7">

              </path>
            </svg>
          </button>
          <CarouselPagination id="training-courses" />
          <button aria-label="Next course" type="button" className="nr-course-next w-button" onClick={() => moveCarousel("training-courses", "next")}>
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="svg-3">
              <path d="M4 12h16m-7-7 7 7-7 7">

              </path>
            </svg>
          </button>
        </div>
      </div>
      <div className="w-embed w-script">
        {"\n"}
      </div>
    </section>
    <section id="programme-options" className="nr-learn-wrap">
      <div className="nr-learn-coursegrid">
        <article id="short-training" className="nr-learn-short">
          <div className="nr-learn-tag">
            {"Programme Duration: 45 Days"}
          </div>
          <h2 className="nr-learn-programme">
            {"45 Days Industrial Training Programme in Mohali"}
          </h2>
          <p className="nr-learn-lead">
            {"Short-Term Industrial Training with Practical Learning"}
          </p>
          <p className="nr-learn-text">
            {"Our 45 days industrial training programme is designed for students who want to gain practical knowledge during their academic training period or semester break."}
          </p>
          <details className="nr-programme-details nr-programme-details">
            <summary className="nr-programme-toggle nr-programme-toggle">
              <span className="nr-programme-more">
                {"Read More"}
              </span>
              <span className="nr-programme-less">
                {"Read Less"}
              </span>
            </summary>
            <p className="nr-learn-text">
              {"The programme helps students understand the fundamentals of their selected specialization through guided exercises, technical assignments and project-based activities."}
            </p>
            <div className="nr-learn-label">
              {"What You Can Gain:"}
            </div>
            <ul role="list" className="nr-learn-gains">
              <li className="nr-learn-gain">
                {"Practical understanding of your selected technology."}
              </li>
              <li className="nr-learn-gain">
                {"Experience with relevant development tools."}
              </li>
              <li className="nr-learn-gain">
                {"Guided technical assignments."}
              </li>
              <li className="nr-learn-gain">
                {"Exposure to project requirements and workflows."}
              </li>
              <li className="nr-learn-gain">
                {"Better problem-solving and technical skills."}
              </li>
              <li className="nr-learn-gain">
                {"Understanding of professional development practices."}
              </li>
            </ul>
          </details>
          <a href="#training-enquiry" className="nr-learn-action">
            {"Apply for Industrial Training"}
          </a>
        </article>
        <article id="extended-training" className="nr-learn-long">
          <div className="nr-learn-tag">
            {"Programme Duration: 6 Months"}
          </div>
          <h2 className="nr-learn-programme">
            {"6 Months Internship Programme in Mohali"}
          </h2>
          <p className="nr-learn-lead">
            {"Develop Technical Skills Through Extended Project Exposure"}
          </p>
          <p className="nr-learn-text">
            {"Our 6 months internship programme is designed for students who want to develop deeper technical knowledge and gain extended exposure to professional IT workflows."}
          </p>
          <details className="nr-programme-details nr-programme-details">
            <summary className="nr-programme-toggle nr-programme-toggle">
              <span className="nr-programme-more">
                {"Read More"}
              </span>
              <span className="nr-programme-less">
                {"Read Less"}
              </span>
            </summary>
            <p className="nr-learn-text">
              {"During the internship, students focus on their selected specialization and develop their understanding through practical assignments, guided activities and project-based learning."}
            </p>
            <div className="nr-learn-label">
              {"What You Can Gain:"}
            </div>
            <ul role="list" className="nr-learn-gains">
              <li className="nr-learn-gain">
                {"Extended practical learning experience."}
              </li>
              <li className="nr-learn-gain">
                {"Technical assignments based on your specialization."}
              </li>
              <li className="nr-learn-gain">
                {"Exposure to project development processes."}
              </li>
              <li className="nr-learn-gain">
                {"Understanding of professional tools and technologies."}
              </li>
              <li className="nr-learn-gain">
                {"Problem-solving and troubleshooting experience."}
              </li>
              <li className="nr-learn-gain">
                {"Opportunities to strengthen your project portfolio."}
              </li>
              <li className="nr-learn-gain">
                {"Better understanding of teamwork and project workflows."}
              </li>
              <li className="nr-learn-gain">
                {"Career guidance and professional development."}
              </li>
            </ul>
          </details>
          <a href="#training-enquiry" className="nr-learn-action">
            {"Apply for Industrial Training"}
          </a>
        </article>
      </div>
    </section>
    <section id="training-benefits" className="nr-learn-wrap">
      <div className="nr-learn-intro">
        <h2 className="nr-learn-heading">
          {"Why Choose Kaswebtech Solutions for "}
          <span className="nr-learn-accent">
            {"Industrial Training?"}
          </span>
        </h2>
        <p className="nr-learn-text">
          {"Choosing an industrial training institute is an important step in developing your technical and professional skills. Kaswebtech Solutions focuses on practical learning and helping students understand the requirements of digital projects."}
        </p>
      </div>
      <ReferenceCarousel id="training-benefits" variant="training" className={"nr-learn-coursegrid"}>
        <SwiperSlide>
          <div className="nr-learn-practice">
            <div className="nr-learn-symbol nr-learn-practice-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 5L2 12l6 7M16 5l6 7-6 7M14 3l-4 18">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Practical Learning Approach"}
            </h3>
            <p className="nr-learn-text">
              {"Understand technical concepts through guided exercises, assignments and project-based activities."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-options">
            <div className="nr-learn-symbol nr-learn-options-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Multiple Training Specializations"}
            </h3>
            <p className="nr-learn-text">
              {"Choose from learning domains of your interest covering development, eCommerce and digital marketing."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-mentor">
            <div className="nr-learn-symbol nr-learn-mentor-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Professional Guidance"}
            </h3>
            <p className="nr-learn-text">
              {"Learn with guidance from professionals familiar with website development and digital project workflows."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-tech">
            <div className="nr-learn-symbol nr-learn-tech-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 4h18v13H3zM12 17v4M7 21h10M7 9l2 2-2 2M12 13h4">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Technology-Focused Learning"}
            </h3>
            <p className="nr-learn-text">
              {"Explore relevant programming languages, development tools and digital platforms according to your specialization."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-timing">
            <div className="nr-learn-symbol nr-learn-timing-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2a10 10 0 1 0 .01 0M12 6v6l4 2">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Flexible Programme Durations"}
            </h3>
            <p className="nr-learn-text">
              {"Choose 45 days of industrial training or a 6 months internship programme according to your academic requirements."}
            </p>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="nr-learn-career">
            <div className="nr-learn-symbol nr-learn-career-icon">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 20V4M3 20h18M6 15l5-6 4 3 6-8M15 4h6v6">

                </path>
              </svg>
            </div>
            <h3 className="nr-learn-sub">
              {"Career-Oriented Development"}
            </h3>
            <p className="nr-learn-text">
              {"Strengthen your technical understanding, problem-solving abilities and confidence in working on digital projects."}
            </p>
          </div>
        </SwiperSlide>
      </ReferenceCarousel>
      <div className="nr-training-navigation">
        <button aria-label="Previous training benefit" type="button" className="nr-course-previous w-button" onClick={() => moveCarousel("training-benefits", "previous")}>
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 12H4m7-7-7 7 7 7">

            </path>
          </svg>
        </button>
        <CarouselPagination id="training-benefits" />
        <button aria-label="Next training benefit" type="button" className="nr-course-next w-button" onClick={() => moveCarousel("training-benefits", "next")}>
          <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="svg">
            <path d="M4 12h16m-7-7 7 7-7 7">

            </path>
          </svg>
        </button>
      </div>
      <div className="w-embed w-script">
        {"\n"}
      </div>
    </section>
    <div className="nr-learn-path">
      <section className="nr-learn-wrap">
        <div className="nr-learn-eligibility">
          <div className="nr-learn-half">
            <h2 className="nr-learn-heading">
              {"Who Can Apply for Industrial Training "}
              <span className="nr-learn-accent">
                {"and Internship?"}
              </span>
            </h2>
            <p className="nr-learn-text">
              {"Our programmes are suitable for students interested in developing practical skills in technology, website development and digital marketing."}
            </p>
            <p className="nr-learn-text">
              {"Students can discuss their academic requirements, preferred specialization and programme duration with our team before applying."}
            </p>
          </div>
          <div className="nr-learn-half">
            <div className="nr-learn-label">
              {"Students from the following academic backgrounds can enquire:"}
            </div>
            <ul role="list" className="nr-learn-list">
              <li className="nr-learn-point">
                {"B.Tech and BE"}
              </li>
              <li className="nr-learn-point">
                {"BCA and MCA"}
              </li>
              <li className="nr-learn-point">
                {"B.Sc. Computer Science"}
              </li>
              <li className="nr-learn-point">
                {"Diploma in Computer Science and IT"}
              </li>
              <li className="nr-learn-point">
                {"Other relevant technical and non-technical programmes"}
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="nr-learn-wrap">
        <div className="nr-learn-split">
          <div className="nr-learn-left">
            <h2 className="nr-learn-heading">
              {"How to Apply for "}
              <span className="nr-learn-accent">
                {"Industrial Training"}
              </span>
              {" or Internship"}
            </h2>
            <p className="nr-learn-text">
              {"Starting your training journey is simple. Follow these steps to discuss and select the right programme."}
            </p>
            <div className="nr-learn-right">
              <div className="nr-learn-step">
                <div aria-hidden="true" className="nr-learn-step-icon nr-training-icon-programme">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 5h5q3 0 3 3 0-3 3-3h5v14h-5q-3 0-3 2 0-2-3-2H4zM12 8v13">

                    </path>
                  </svg>
                </div>
                <div className="nr-learn-stepcopy">
                  <h3 className="nr-learn-question">
                    {"Choose Your Programme"}
                  </h3>
                </div>
              </div>
              <div className="nr-learn-step">
                <div aria-hidden="true" className="nr-learn-step-icon nr-training-icon-specialization">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17l2.5 2.5L22 14">

                    </path>
                  </svg>
                </div>
                <div className="nr-learn-stepcopy">
                  <h3 className="nr-learn-question">
                    {"Select Your Specialization"}
                  </h3>
                </div>
              </div>
              <div className="nr-learn-step">
                <div aria-hidden="true" className="nr-learn-step-icon nr-training-icon-enquiry">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 3 3 10l7 4 4 7zM10 14 21 3">

                    </path>
                  </svg>
                </div>
                <div className="nr-learn-stepcopy">
                  <h3 className="nr-learn-question">
                    {"Submit Your Enquiry"}
                  </h3>
                </div>
              </div>
              <div className="nr-learn-step">
                <div aria-hidden="true" className="nr-learn-step-icon nr-training-icon-discussion">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-6 4v-4a2 2 0 0 1-1-2V6a2 2 0 0 1 2-2zM7 9h10M7 13h6">

                    </path>
                  </svg>
                </div>
                <div className="nr-learn-stepcopy">
                  <h3 className="nr-learn-question">
                    {"Discuss Programme Details"}
                  </h3>
                </div>
              </div>
              <div className="nr-learn-step">
                <div aria-hidden="true" className="nr-learn-step-icon nr-training-icon-graduation">
                  <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8">

                    </path>
                  </svg>
                </div>
                <div className="nr-learn-stepcopy">
                  <h3 className="nr-learn-question">
                    {"Begin Your Training"}
                  </h3>
                </div>
              </div>
            </div>
            <a href="#training-enquiry" className="nr-learn-action">
              {"Enquire Now"}
            </a>
          </div>
          <div className="nr-enquiry-guide">
            <h3 className="nr-enquiry-heading">
              {"What to include in your enquiry"}
            </h3>
            <div className="nr-enquiry-line">
              <div aria-hidden="true" className="nr-enquiry-check">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l3 3 7-7">

                  </path>
                </svg>
              </div>
              <span className="nr-enquiry-caption">
                {"Your name, email and phone number"}
              </span>
            </div>
            <div className="nr-enquiry-line">
              <div aria-hidden="true" className="nr-enquiry-check">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l3 3 7-7">

                  </path>
                </svg>
              </div>
              <span className="nr-enquiry-caption">
                {"Your degree or current course"}
              </span>
            </div>
            <div className="nr-enquiry-line">
              <div aria-hidden="true" className="nr-enquiry-check">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l3 3 7-7">

                  </path>
                </svg>
              </div>
              <span className="nr-enquiry-caption">
                {"Preferred duration (45 days or 6 months)"}
              </span>
            </div>
            <div className="nr-enquiry-line">
              <div aria-hidden="true" className="nr-enquiry-check">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l3 3 7-7">

                  </path>
                </svg>
              </div>
              <span className="nr-enquiry-caption">
                {"The skill you want to learn"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <FaqSection
        id="training-faq"
        headingId="nr-training-faq-heading"
        title="Frequently Asked "
        highlight="Questions"
        description="Find out who can apply, which courses are available and how to join our industrial training and internship programmes in Mohali."
        items={industrialTrainingFaqs}
      />
    </div>
    <section id="training-enquiry" className="nr-learn-wrap">
      <div className="nr-learn-contact">
        <div className="nr-learn-left">
          <h2 className="nr-learn-closing">
            {"Start Your IT Training Journey with "}
            <span className="nr-learn-accent">
              {"Kaswebtech Solutions"}
            </span>
          </h2>
          <p className="nr-learn-light">
            {"Looking for an industrial training institute in Mohali or Chandigarh to develop practical technical skills?"}
          </p>
          <p className="nr-learn-light">
            {"Whether you are interested in 45 days industrial training or a 6 months internship, Kaswebtech Solutions can help you explore a suitable learning programme."}
          </p>
          <p className="nr-learn-light">
            {"Choose your specialization, understand the available training options and take the next step towards developing your technical skills."}
          </p>
          <div className="nr-learn-row">
            <a href="#wf-form-Contact-Form" className="nr-learn-action">
              {"Apply for Industrial Training"}
            </a>
            <Link className="nr-learn-outline" to="/contact-us">
              {"Contact Our Team"}
            </Link>
          </div>
        </div>
        <div className="nr-learn-formslot">
          <div id="w-node-_020930a7-6a15-8bc0-5f39-980d902b7135-26663ddd" className="border-wrap">
            <h2 className="h2">
              {"Training Enquiry"}
            </h2>
            <p className="paragraph">
              {"Include your programme, specialization and educational background in your message."}
            </p>
            <form id="wf-form-Contact-Form" name="wf-form-Contact-Form" data-name="Industrial Training Form" method="post" className="form-inner contact-form" onSubmit={submitEnquiry}>
              <div className="flex-row-outer">
                <div className="input-wrapper _15p-right">
                  <label htmlFor="First-Name-3" className="input-label">
                    {"First Name"}
                  </label>
                  <input className="input w-input" maxLength="256" name="first_name" data-name="First Name 3" placeholder="First Name" type="text" id="First-Name-3" required />
                </div>
                <div className="input-wrapper">
                  <label htmlFor="Last-Name-3" className="input-label">
                    {"Last Name"}
                  </label>
                  <input className="input w-input" maxLength="256" name="last_name" data-name="Last Name 3" placeholder="Last Name" type="text" id="Last-Name-3" />
                </div>
              </div>
              <div className="flex-row-outer">
                <div className="input-wrapper _15p-right">
                  <label htmlFor="Email-4" className="input-label">
                    {"Email"}
                  </label>
                  <input className="input w-input" maxLength="256" name="email" data-name="Email 4" placeholder="email@gmail.com" type="email" id="Email-4" required />
                </div>
                <div className="input-wrapper">
                  <label htmlFor="Phone-2" className="input-label">
                    {"Phone"}
                  </label>
                  <input className="input w-input" maxLength="256" name="phone" data-name="Phone 2" placeholder="Phone" type="tel" id="Phone-2" />
                </div>
              </div>
              <div className="input-wrapper">
                <label htmlFor="field-2" className="input-label">
                  {"Message"}
                </label>
                <textarea id="field-2" name="message" maxLength="5000" data-name="field" placeholder="" className="input w-input" required>

                </textarea>
              </div>
              <div className="spacer-xs">

              </div>
              <input type="checkbox" name="botcheck" hidden style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
              <input type="submit" className="button in-form form_btnt w-button" value={loading ? "Please wait..." : "Submit"} disabled={loading} />
            </form>
            {success && (
              <div className="success-message-2 w-form-done" role="status" style={{ display: "block", marginTop: "15px" }}>
                Thank you! Your submission has been received!
              </div>
            )}
            {error && (
              <div className="w-form-fail" role="alert" style={{ display: "block", marginTop: "15px" }}>
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default function IndustrialTrainingsPage() {
  return <CarouselProvider><IndustrialTrainingsPageContent /></CarouselProvider>
}
