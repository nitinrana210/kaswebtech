# SEO details edit karne ka tareeqa

Sabhi pages ki SEO settings **`src/config/seo.js`** mein hain.

App detail pages ka content **`src/data/appDetails.js`** mein hai. Har app ke `name`, `description`, `features`, `plans`, `icon` aur `screenshot` yahin edit karein. In pages ka SEO isi data se banta hai; alag meta title/description ke liye app ki entry mein `seoTitle` aur `seoDescription` add kar sakte hain. `src/config/seo.js` mein us path ki explicit entry auto-generated app SEO ko override karegi.

1. `seoPages` mein page ka path dhoondhein, jaise `"/blogs"`.
2. `title`, `description` aur `keywords` ko edit karein.
3. `canonical` us page ka preferred production URL path hai. Poora URL `seoSite.url` ke saath banta hai.
4. `npm run build` chalayein aur updated **poora `dist` folder** deploy karein.

```js
"/blogs": {
  "title": "Our Blog",
  "description": "Apni updated blog description yahan likhein.",
  "keywords": ["web design", "UX design", "Kaswebtech Solutions blog"],
  "canonical": "/blogs"
}
```

- **Website domain:** `seoSite.url`. Canonical, Open Graph aur sitemap URLs isi se bante hain.
- **Sharing preview image:** default ke liye `seoSite.defaultImage` aur `defaultImageAlt`; kisi page ke liye uski entry mein `image` aur `imageAlt` add karein. Image `public/images/` mein rakhein aur value `/images/file-name.png` likhein.
- **Google verification:** `seoSite.googleSiteVerification`. Existing live site's verification value preserve ki gayi hai.
- **Robots metadata:** common value `seoSite.robots`; kisi page ki `robots` value uska override hai.
- **Open Graph / Twitter:** title aur description wahi page entry se automatically update hote hain.
- **Actual page URL:** browser URL React Router ke `src/App.jsx` routes se aata hai. Page URL badalna ho to route, internal links aur `seoPages` key/canonical tino update karein. Sirf `canonical` edit karne se browser URL nahi badalta.
- **Visible page heading/content:** JSX/data files mein hai; meta title badalne se visible heading nahi badlegi.

`index.html` ka `seo:start` / `seo:end` block, `public/robots.txt`, `public/sitemap.xml` aur build ke route HTML files generated hain. Inhe manually edit na karein; source of truth `src/config/seo.js` hai.

`npm run dev` default SEO files refresh karta hai. Config edit karne ke baad browser refresh karein. Production ke liye har baar `npm run build` zaroor chalayein.

Build har configured page ke liye alag `dist/<route>/index.html` banata hai. Hosting ko existing files/directories serve karni chahiye; SPA fallback uske baad ho. Isse har page ke title, description, keywords aur canonical JavaScript chalne se pehle bhi uske HTML source mein milte hain. Page content React se render hota hai.

Live site check mein About Us ki unrelated description aur Blog Post ka `kas` title / unrelated description mile the. Unki SEO entries actual page content ke hisaab se sahi ki gayi hain. Keywords har existing page ke content ke hisaab se add kiye gaye hain.
