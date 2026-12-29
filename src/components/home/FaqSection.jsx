import FaqSection from '../ui/FaqSection.jsx'
import { homeFaqs } from '../../data/faqs.js'

export default function HomeFaqSection() {
  return <FaqSection
    id="home-faq"
    headingId="kas-faq-heading"
    title="Frequently Asked Questions About Our "
    highlight="IT Services"
    description="Learn more about Kaswebtech Solutions, our development capabilities, digital services and project approach."
    items={homeFaqs}
  />
}
