import { Link } from 'react-router-dom'


export default function TrainingSection() {

  return (
    <section id="home-industrial-training" aria-labelledby="kas-training-title" className="kas-training nr-traning-new-home">
      <div className="kas-training__inner">
        <div className="kas-training__panel">
          <header className="kas-training__intro">
            <p className="kas-training__eyebrow">
              <span aria-hidden="true" className="kas-training-eyebrow-dot">

              </span>
              {"LEARN • BUILD • GROW"}
            </p>
            <h2 id="kas-training-title" className="kas-training__title">
              {"Industry-Oriented IT Training Programs in "}
              <span className="kas-training-location">
                {"Mohali & Chandigarh"}
              </span>
            </h2>
            <p className="kas-training__copy">
              {"At Kaswebtech Solutions, we offer practical industrial training programs designed to help students develop technical knowledge and gain hands-on experience in modern IT technologies."}
            </p>
            <p className="kas-training__copy kas-training-copy-follow">
              {"Our training approach combines programming fundamentals, practical assignments, project-based learning and professional development to help students prepare for real-world IT environments."}
            </p>
            <div className="kas-training__actions">
              <Link to="/industrial-trainings" className="kas-training__button kas-training__button--primary">
                {"Explore Training Programs "}
                <span aria-hidden="true">
                  {"↗"}
                </span>
              </Link>
              <a href="https://kaswebtechsolutions.com/student-form" className="kas-training__button">
                {"Apply for Industrial Training "}
                <span aria-hidden="true">
                  {"→"}
                </span>
              </a>
            </div>
          </header>
          <figure className="kas-training__artwork">
            <img src="/images/home/kas-training-illustration-of-a-student-coding-on-a-laptop-bb743192.png" loading="lazy" sizes="(max-width: 479px) 82vw, (max-width: 767px) 84vw, (max-width: 991px) 72vw, (max-width: 1919px) 37vw, 552px" alt="KAS training illustration of a student coding on a laptop" className="kas-training-image" />
          </figure>
        </div>
        <div className="kas-training__details">
          <div>
            <h3 className="kas-training__subtitle">
              {"Our Training Programs"}
            </h3>
            <ul role="list" className="kas-training__programs">
              <li className="kas-training__program">
                {"Full Stack Development Training"}
              </li>
              <li className="kas-training__program">
                {"Web Development Training"}
              </li>
              <li className="kas-training__program">
                {"Frontend Development Training"}
              </li>
              <li className="kas-training__program">
                {"Backend Development Training"}
              </li>
              <li className="kas-training__program">
                {"Shopify Development Training"}
              </li>
              <li className="kas-training__program">
                {"WordPress Development Training"}
              </li>
              <li className="kas-training__program">
                {"Digital Marketing & SEO Training"}
              </li>
            </ul>
          </div>
          <div className="kas-training__eligibility">
            <h3 className="kas-training__subtitle">
              {"Who Can Apply?"}
            </h3>
            <p className="kas-training__copy kas-training-copy-eligibility">
              {"Students from B.Tech, BCA, MCA, All it dipolomas and other relevant academic backgrounds can explore training opportunities based on the eligibility criteria of individual programs."}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
