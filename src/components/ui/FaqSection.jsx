import '../../styles/faq.css'

export default function FaqSection({ id, headingId = `${id}-heading`, title, highlight, description, items }) {
  return <section id={id} aria-labelledby={headingId} className="kas-faq">
    <div className="kas-faq__panel">
      <header>
        <h2 id={headingId} className="kas-faq__title">
          {title}{highlight && <span className="kas-faq-accent">{highlight}</span>}
        </h2>
        {description && <p className="kas-faq__intro">{description}</p>}
      </header>
      <div className="kas-faq__items">
        {items.map(({ id: itemId, question, answer }) => <details id={itemId} key={question} open className="kas-faq__item">
          <summary className="kas-faq__question">
            {question}<span aria-hidden="true" className="kas-faq__icon">+</span>
          </summary>
          <p className="kas-faq__answer">{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}
