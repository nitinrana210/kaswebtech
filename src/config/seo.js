import { appDetails } from '../data/appDetails.js'

/**
 * EDIT WEBSITE SEO HERE.
 * title / description / keywords: change the relevant page below.
 * canonical: production page URL path (not the browser route).
 * seoSite.url: production domain, used for canonical, sharing and sitemap URLs.
 * After changes: npm run build, then deploy the updated dist folder.
 * index.html SEO, robots.txt and sitemap.xml are generated from this file.
 */
export const seoSite = {
  "url": "https://kaswebtechsolutions.com",
  "name": "Kaswebtech Solutions",
  "language": "en",
  "defaultImage": "/images/kaswebtech-logo.png",
  "defaultImageAlt": "Kaswebtech Solutions",
  "robots": "index, follow",
  "twitterCard": "summary_large_image",
  "googleSiteVerification": "T9wzhN6BNdAQx2Rbqm2duRHZ7XJuEeliwR8LgxrHnIA"
}

// Object keys are the routes registered in App.jsx.
export const seoPages = {
  // App titles and descriptions can be edited in src/data/appDetails.js.
  ...Object.fromEntries(Object.values(appDetails).map((app) => [app.path, {
    title: app.seoTitle || `${app.name} Shopify App | Kaswebtech Solutions`,
    description: app.seoDescription || app.description,
    keywords: [app.name, 'Shopify app', 'Kaswebtech Solutions', ...app.features],
    canonical: app.path,
    image: app.screenshot,
    imageAlt: `${app.name} app interface`,
  }])),
  "/ai-solutions-services": {
    "title": "AI Solutions & AI Search Optimization Services | Kas Webtech Solutions",
    "description": "Explore AI solutions from Kas Webtech Solutions, including AI search optimization, AIO, AEO, GEO, chatbots, business automation, content and data analysis.",
    "keywords": ["AI solutions services", "AI search optimization", "AIO", "answer engine optimization", "generative engine optimization", "AI chatbot development", "AI business automation"],
    "canonical": "/ai-solutions-services"
  },
  "/email-marketing-services": {
    "title": "Email Marketing Services That Help Your Business Grow | Kaswebtech Solutions",
    "description": "Grow customer relationships with email marketing by Kaswebtech Solutions. Get campaign management, email design, newsletters, automation and performance tracking.",
    "keywords": ["email marketing services", "email campaign management", "email automation", "newsletter marketing", "email template design", "email marketing strategy"],
    "canonical": "/email-marketing-services"
  },
  "/whatsapp-marketing-services": {
    "title": "WhatsApp Marketing Services for Business Growth | Kaswebtech Solutions",
    "description": "Connect with customers through WhatsApp marketing, Business API integration, chatbots, automated replies and messaging campaigns by Kaswebtech Solutions.",
    "keywords": ["WhatsApp marketing services", "WhatsApp Business API integration", "WhatsApp chatbot development", "WhatsApp automation", "WhatsApp campaigns"],
    "canonical": "/whatsapp-marketing-services"
  },
  "/paid-ads-google-meta": {
    "title": "Google Ads & Meta Ads Agency in Mohali and Chandigarh | Kas Webtech Solutions",
    "description": "Kas Webtech Solutions manages Google Ads, Facebook and Instagram campaigns in Mohali and Chandigarh, with targeting, creative design and conversion tracking.",
    "keywords": ["Google Ads Mohali", "Meta Ads Chandigarh", "paid advertising services", "PPC management", "Facebook ads", "Instagram ads"],
    "canonical": "/paid-ads-google-meta"
  },
  "/digital-marketing": {
    "title": "Digital Marketing Services | Kaswebtech Solutions",
    "description": "Grow your business with Kaswebtech Solutions' digital marketing services, including SEO, social media, Google Ads, content marketing and lead generation.",
    "keywords": ["digital marketing services", "digital marketing Mohali", "online marketing Chandigarh", "SEO", "social media marketing", "lead generation"],
    "canonical": "/digital-marketing"
  },
  "/seo-services": {
    "title": "SEO Company in Mohali & Chandigarh | Kaswebtech Solutions",
    "description": "Improve search visibility with SEO services in Mohali and Chandigarh. Kaswebtech Solutions offers SEO audits, local SEO, technical SEO and content optimization.",
    "keywords": ["SEO company Mohali", "SEO services Chandigarh", "local SEO", "technical SEO", "SEO audit", "ecommerce SEO"],
    "canonical": "/seo-services"
  },
  "/social-media-services": {
    "title": "Social Media Marketing Services | Kaswebtech Solutions",
    "description": "Build your brand with social media marketing in Mohali and Chandigarh. Get content creation, account management, Meta ads and reporting from Kaswebtech Solutions.",
    "keywords": ["social media marketing", "social media services Mohali", "social media management Chandigarh", "Facebook advertising", "Instagram marketing", "LinkedIn marketing"],
    "canonical": "/social-media-services"
  },
  "/": {
    "title": "Kaswebtech | Global Digital Agency, Web Design & IT Services",
    "description": "Kaswebtech is a global digital agency delivering professional web design, IT services, and smart digital solutions to help businesses build, grow, and succeed online.",
    "keywords": [
      "Kaswebtech Solutions",
      "web design",
      "website development",
      "IT services",
      "Shopify development",
      "digital marketing"
    ],
    "canonical": "/"
  },
  "/portfolio": {
    "title": "Portfolio",
    "description": "Explore Kaswebtech Solutions' portfolio — Landing Pages, Shopify, WordPress, Wix & Webflow projects across e-commerce, beauty, health, and more industries.",
    "keywords": [
      "Kaswebtech Solutions portfolio",
      "website design projects",
      "Shopify stores",
      "WordPress development",
      "Webflow projects"
    ],
    "canonical": "/portfolio"
  },
  "/industrial-trainings": {
    "title": "Industrial Training Institute in Mohali & Chandigarh",
    "description": "Looking for an industrial training institute in Mohali or Chandigarh? Get practical IT training with live projects, internships and placement assistance.",
    "keywords": [
      "industrial training Mohali",
      "industrial training Chandigarh",
      "IT training",
      "web development training",
      "6 months internship",
      "45 days training"
    ],
    "canonical": "/industrial-trainings"
  },
  "/apps": {
    "title": "Shopify Apps from Kaswebtech Solutions",
    "description": "Explore Shopify apps from Kaswebtech Solutions to enhance store functionality, boost sales, and improve user experience with powerful, easy-to-use tools. now!",
    "keywords": [
      "Kaswebtech Shopify apps",
      "Shopify store apps",
      "Shopify app development",
      "eCommerce tools",
      "customer feedback apps"
    ],
    "canonical": "/apps"
  },
  "/contact-us": {
    "title": "Contact Us",
    "description": "Kaswebtech Solutions is a trusted IT partner offering innovative web development, designing & digital marketing services with a skilled team and dedicated support.",
    "keywords": [
      "contact Kaswebtech Solutions",
      "IT company Mohali",
      "website development enquiry",
      "Shopify development services",
      "digital marketing services"
    ],
    "canonical": "/contact-us"
  },
  "/blogs": {
    "title": "Our Blog",
    "description": "Read Kaswebtech Solutions' blogs on web design, UX principles, responsive design, color theory & latest trends. Stay updated with expert IT insights.",
    "keywords": [
      "Kaswebtech Solutions blog",
      "web design blog",
      "UX design",
      "responsive web design",
      "color theory",
      "IT insights"
    ],
    "canonical": "/blogs"
  },
  "/about-us": {
    "title": "About Us",
    "description": "Learn about Kaswebtech Solutions, an IT company in Mohali providing website development, Shopify stores, UI/UX design and digital marketing services.",
    "keywords": [
      "about Kaswebtech Solutions",
      "IT company Mohali",
      "web development company",
      "Shopify development",
      "digital solutions"
    ],
    "canonical": "/about-us"
  },
  "/our-staff": {
    "title": "Our Expert Team – IT & Software Professionals | Kaswebtech Solutions",
    "description": "Meet our expert IT and software professionals at Kaswebtech Solutions. A skilled team dedicated to delivering reliable, high-quality digital solutions.",
    "keywords": [
      "Kaswebtech Solutions team",
      "IT professionals",
      "software developers",
      "web development team",
      "Shopify experts"
    ],
    "canonical": "/our-staff"
  },
  "/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic": {
    "title": "AI-Driven Content Strategy: Improve SEO, AI Visibility & Organic Traffic | Kaswebtech Solutions",
    "description": "Discover how AI-driven content strategies improve keyword research, SEO performance and AI search visibility while attracting relevant organic traffic.",
    "keywords": [
      "AI-driven content strategy",
      "SEO content planning",
      "AI search visibility",
      "keyword research",
      "organic traffic",
      "generative engine optimization"
    ],
    "canonical": "/blog-post/ai-driven-content-strategy-improve-seo-ai-visibility-and-organic-traffic",
    "type": "article",
    "image": "/images/blogs/red-neon-lights-in-abstract-geometric-pattern-b6b50c7de0.webp",
    "imageAlt": "AI-driven content strategy: SEO, AI visibility and organic traffic"
  }
}
