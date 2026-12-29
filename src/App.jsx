import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import SiteLayout from './components/layout/SiteLayout.jsx'
import PageLoader from './components/ui/PageLoader.jsx'
const PortfolioPage = lazy(() => import('./pages/PortfolioPage.jsx'))
const IndustrialTrainingsPage = lazy(() => import('./pages/IndustrialTrainingsPage.jsx'))
const AppsPage = lazy(() => import('./pages/AppsPage.jsx'))
const ContactPage = lazy(() => import('./pages/ContactPage.jsx'))
const BlogsPage = lazy(() => import('./pages/BlogsPage.jsx'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage.jsx'))
const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const StaffPage = lazy(() => import('./pages/StaffPage.jsx'))
const DigitalMarketingPage = lazy(() => import('./pages/DigitalMarketingPage.jsx'))
const SeoServicesPage = lazy(() => import('./pages/SeoServicesPage.jsx'))
const SocialMediaPage = lazy(() => import('./pages/SocialMediaPage.jsx'))
const AppDetailPage = lazy(() => import('./pages/AppDetailPage.jsx'))
const PaidAdsPage = lazy(() => import('./pages/PaidAdsPage.jsx'))
const WhatsAppMarketingPage = lazy(() => import('./pages/WhatsAppMarketingPage.jsx'))
const EmailMarketingPage = lazy(() => import('./pages/EmailMarketingPage.jsx'))
const AiSolutionsPage = lazy(() => import('./pages/AiSolutionsPage.jsx'))

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/industrial-trainings" element={<IndustrialTrainingsPage />} />
          <Route path="/apps" element={<AppsPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/blog-post" element={<Navigate to="/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic" replace />} />
          <Route path="/blog-post/:slug" element={<BlogPostPage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/our-staff" element={<StaffPage />} />
          <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
          <Route path="/seo-services" element={<SeoServicesPage />} />
          <Route path="/social-media-services" element={<SocialMediaPage />} />
          <Route path="/social-media-services-2" element={<Navigate to="/social-media-services" replace />} />
          <Route path="/paid-ads-google-meta" element={<PaidAdsPage />} />
          <Route path="/whatsapp-marketing-services" element={<WhatsAppMarketingPage />} />
          <Route path="/email-marketing-services" element={<EmailMarketingPage />} />
          <Route path="/ai-solutions-services" element={<AiSolutionsPage />} />
          <Route path="/:appSlug" element={<AppDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
