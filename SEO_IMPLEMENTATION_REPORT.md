# Universal Central School (UCS) — SEO, Local SEO, GEO, AEO & Search Visibility Report

**Production Canonical Domain:** `https://universalcentralschool.in`  
**Framework:** Next.js 16.3.5 (App Router, React 19, TypeScript, Webpack production build `next build --webpack`)

---

## 1. Changes Implemented

### Technical SEO & Metadata API
- Configured `metadataBase: new URL("https://universalcentralschool.in")` and `title.template` (`%s | Universal Central School`) in `app/layout.tsx`.
- Built shared metadata and Schema.org utilities in `lib/seo.ts` (`buildPageMetadata`, `buildOrganizationJsonLd`, `buildWebPageJsonLd`, `buildBreadcrumbJsonLd`, `buildFaqJsonLd`, `buildAcademicsProgramsJsonLd`, `buildAchievementsJsonLd`, `buildAlumniJsonLd`, `buildImageObjectsJsonLd`).
- Added unique titles, unique descriptions, canonical URLs (`alternates.canonical`), Open Graph tags (`en_IN`), Twitter/X `summary_large_image` cards, and `robots` directives (`index: true`, `follow: true`, `googleBot` preview settings) to all 9 public routes.
- Added `app/manifest.ts` (`/manifest.webmanifest`) with UCS branding and `/ucs-logo.png`.
- Added custom `app/not-found.tsx` (HTTP 404 with `noindex, follow: false`) and `app/error.tsx` error boundary.
- Configured optional Google Search Console verification token support via `GOOGLE_SITE_VERIFICATION` in `app/layout.tsx` (omitted when unset; no placeholder token committed).
- Configured optional privacy-conscious Google Analytics 4 (`components/GoogleAnalytics.tsx`) via `NEXT_PUBLIC_GA_ID` (`anonymize_ip: true`, `allow_google_signals: false`, `allow_ad_personalization_signals: false`; renders zero tracking scripts when unset).

### Semantic HTML5, Accessibility & Navigation
- Added a skip-to-main-content link in `app/layout.tsx` targeting `#main-content`.
- Separated top-level `<header>` (`Navbar`), `<main id="main-content">`, and `<footer>` (`Footer`) landmarks across all pages so `<header>` and `<footer>` are siblings of `<main>`.
- Added visible `<Breadcrumbs />` navigation (`components/Breadcrumbs.tsx`) across all 8 subpages matching `BreadcrumbList` JSON-LD.
- Fixed heading hierarchy across `IntroSplash.tsx`, `Footer.tsx`, `ChatAssistant.tsx`, `app/academics/page.tsx`, and `app/contact/ContactClient.tsx` so every page has one `<h1>` and non-skipped heading levels.
- Improved keyboard and screen-reader accessibility:
  - Added `aria-current="page"` and `aria-label="Mobile Navigation"` / `aria-label="Footer Navigation"`.
  - Linked all form `<label htmlFor>` attributes to `<input>`, `<select>`, and `<textarea>` `id` attributes and added `aria-live="polite"` status/error feedback on `/admissions` and `/contact`.
  - Converted clickable gallery cards (`app/gallery/GalleryClient.tsx`) and achievement thumbnails (`app/achievements/AchievementsClient.tsx`) to `<button type="button">` elements and added `role="dialog"`, `aria-modal="true"`, and `Escape` key closing to both lightboxes.
- Added global `@media (prefers-reduced-motion: reduce)` handling in `app/globals.css`.

### Security & Indexing Hygiene
- Updated `next.config.ts`:
  - `poweredByHeader: false` (removes `X-Powered-By` server header).
  - Security headers on `/(.*)`: `X-DNS-Prefetch-Control`, `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: origin-when-cross-origin`, `Permissions-Policy`.
  - `X-Robots-Tag: noindex, nofollow, noarchive` on `/api/:path*`.
  - Explicit `Content-Type: text/plain; charset=utf-8` on `/llms.txt`.
- Left `app/api/enquiry/route.ts` and the Google Sheets enquiry integration completely unchanged; no credentials or webhook URLs exposed in client code or metadata.

---

## 2. Routes Optimised

All 9 public indexable routes have been updated and verified:

| Route | Page Title & Focus | Canonical URL |
| --- | --- | --- |
| `/` | Homepage — English Medium School in Mahabubnagar (Est. 1994) | `https://universalcentralschool.in` |
| `/about` | About Us — Heritage Since 1994, Core Beliefs & Archival Story | `https://universalcentralschool.in/about` |
| `/academics` | Academics & Curriculum — Pre-Primary, Primary & Upper Primary | `https://universalcentralschool.in/academics` |
| `/student-life` | Student Life, Karate, Dance, Sports & Campus Facilities | `https://universalcentralschool.in/student-life` |
| `/achievements` | Official Student Achievement Archive | `https://universalcentralschool.in/achievements` |
| `/gallery` | Campus, Labs, Assembly & Achievements Photo Archive | `https://universalcentralschool.in/gallery` |
| `/admissions` | Admissions Process (Nursery–Grade VII) & Enquiry Form | `https://universalcentralschool.in/admissions` |
| `/contact` | Mahabubnagar Branches, Contact Channels & Directions | `https://universalcentralschool.in/contact` |
| `/alumni` | Alumni & Legacy — Donuru Ananya Reddy, IAS | `https://universalcentralschool.in/alumni` |

---

### Schema Types Implemented (JSON-LD)

Rendered via `components/JsonLd.tsx` using safe `<` Unicode escaping (`\u003c`):
- **Site-wide (`app/layout.tsx`)**: `["School", "EducationalOrganization"]` (official name, alternate names, established `1994`, logo, campus images, Mahabubnagar/Mettugadda/Yenugonda/Telangana `areaServed`, `subOrganization` records for both Mahabubnagar branches, `hasOfferCatalog` across Pre-Primary/Primary/Upper Primary, `amenityFeature` for Library/Labs/Courtyard/CCTV/Drinking Water, verified phones `+91-9848228013` / `+91-7842383082`, email, Instagram/YouTube `sameAs`) + `WebSite`.
- **`/`**: `WebPage` (with `SpeakableSpecification`) + `FAQPage` (matching the visible 8-question parent guide section).
- **`/about`**: `AboutPage` + `BreadcrumbList`.
- **`/academics`**: `WebPage` + `BreadcrumbList` + `ItemList` of `EducationalOccupationalProgram` wings + `FAQPage` (4 curriculum Q&As).
- **`/student-life`**: `WebPage` + `BreadcrumbList` + `ItemList` of `ImageObject` facility photos + `FAQPage` (4 campus & activities Q&As).
- **`/achievements`**: `CollectionPage` + `BreadcrumbList` + `ItemList` of `CreativeWork` / `Event` student milestone records.
- **`/gallery`**: `ImageGallery` + `BreadcrumbList`.
- **`/admissions`**: `WebPage` + `BreadcrumbList` + `FAQPage` (matching the visible 5-question Admissions FAQ).
- **`/contact`**: `ContactPage` + `BreadcrumbList` + `FAQPage` (4 campus & directions Q&As).
- **`/alumni`**: `WebPage` + `BreadcrumbList` + `Person` (Donuru Ananya Reddy, IAS, `alumniOf` UCS) + `VideoObject` (classroom interaction video).

---

## 4. Sitemap and Robots Configuration

- **`app/robots.ts`** (`/robots.txt`):
  - Explicitly allows `*`, `Googlebot`, `Googlebot-Image`, `Googlebot-Video`, `Google-Extended`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `anthropic-ai` to crawl `/`, `/llms.txt`, and `/llms-full.txt` (does not block CSS, JS, images, or public pages).
  - Disallows `/api/`, `/admin/`, `/private/`.
  - `Host: https://universalcentralschool.in`
  - `Sitemap: https://universalcentralschool.in/sitemap.xml`
- **`app/sitemap.ts`** (`/sitemap.xml`):
  - Lists all 9 canonical public routes under `https://universalcentralschool.in`.
  - Computes `lastModified` dynamically from actual source file modification times (`fs.statSync`).
  - Includes verified image URLs (`<image:image>`) across all visual routes and `<video:video>` for the alumni classroom interaction video on `/alumni`.
  - Excludes `/api/enquiry`, private paths, and temporary deployment URLs.

---

## 5. Local SEO, GEO & AEO Improvements

- **Local SEO (Mahabubnagar, Telangana):** Naturally aligned page titles, meta descriptions, copy, image `alt` attributes, and structured data with verified parent search intent (*Universal Central School Mahabubnagar*, *English medium school in Mahabubnagar*, *Primary school in Mahabubnagar*, *School admissions in Mahabubnagar*, *Mettugadda* and *Sri Ramakrishna Colony, Yenugonda*) without keyword stuffing or unverified claims.
- **GEO (Generative Engine Optimisation):**
  - Created `public/llms.txt` (summary index) and `public/llms-full.txt` (complete plain-text verified institutional knowledge base), both linked in `<head>` via `alternates.types`.
  - Added a structured `<dl>` "Universal Central School (UCS) — At a Glance" institutional profile on `/about` and standardized entity naming (`Universal Central School (UCS)`).
- **AEO (Answer Engine Optimisation):**
  - Added reusable `components/FaqSection.tsx` with clear conversational answers on `/` (`HOME_FAQS`), `/academics` (`ACADEMICS_FAQS`), `/student-life` (`STUDENT_LIFE_FAQS`), `/admissions` (`ADMISSIONS_FAQS`), and `/contact` (`CONTACT_FAQS`), each backed by matching `FAQPage` JSON-LD and `SpeakableSpecification`.

---

## 6. Performance & Image Changes

- Replaced deprecated `priority` prop on `next/image` (per Next.js 16 docs) with `preload` on the homepage hero LCP image (`/school.png`) and `loading="eager"` on the small `Navbar` / `IntroSplash` crest images so they do not compete with hero LCP preloading.
- Enabled `images: { formats: ["image/avif", "image/webp"] }` in `next.config.ts`.
- Connected `Geist` (`--font-geist-sans`) in `app/globals.css` with `display: "swap"` on `next/font/google`.
- Kept all existing photographs, layouts, and animations intact while enriching descriptive `alt` text on home, academics, student life, achievements, and gallery images.

---

## 7. Tests Performed & Results

Executed after the final edit:

1. **TypeScript (`npx tsc --noEmit`)**: Passed (exit code `0`).
2. **ESLint (`npm run lint`)**: Passed with zero errors or warnings (exit code `0`).
3. **Production Webpack Build (`npm run build` -> `next build --webpack`)**: Passed; Next.js `16.3.5 (webpack)` compiled and prerendered 16/16 static routes plus `/api/enquiry` dynamic route cleanly.
4. **Live Production Server Verification (`npx next start -p 3199`)**:
   - All 9 public routes returned HTTP `200`, unique `<title>`, unique `<meta name="description">`, exact `https://universalcentralschool.in` canonical `<link>`, Open Graph & Twitter tags, `noindex: false`, exactly one `<h1>` per page, and 100% valid `JSON.parse`-verified JSON-LD blocks.
   - `/robots.txt`, `/sitemap.xml`, `/llms.txt` (`text/plain; charset=utf-8`), and `/manifest.webmanifest` returned HTTP `200` with valid content.
   - Unmatched URL returned HTTP `404` with `noindex`.
   - `/api/enquiry` returned `X-Robots-Tag: noindex, nofollow, noarchive`.
   - Security headers verified (`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `X-Powered-By` omitted).
   - All 24 referenced local images and video files verified present under `public/`.

*(Note: Live Lighthouse / Core Web Vitals scores on `https://universalcentralschool.in` should be measured after deployment to production.)*

---

## 8. Missing Information Requiring School Administration Approval

To maintain factual integrity, the following unverified details were **not invented** and are documented for future confirmation:
1. **Principal's Profile:** Full name, qualifications, approved photograph, and short biography (needed before adding a `Person` schema for the Principal).
2. **Board Affiliation / School Code:** Official recognition/affiliation board name and UDISE/school code.
3. **Exact Postal Street Addresses & PIN Codes:** Exact door/plot numbers, landmarks, and PIN codes for the Mettugadda and Sri Ramakrishna Colony (Yenugonda) campuses.
4. **Verified Geo-Coordinates:** Exact latitude/longitude from official Google Business Profiles (`GeoCoordinates` schema).
5. **Working Hours & Academic Session Dates:** Official office/school hours (`openingHoursSpecification`) and admissions open/close dates.
6. **Achievement Year Verification:** Exact years for the non-2023 records in `data/achievements.ts` currently marked `isYearVerified: false`.

---

## 9. Google Search Console & Hostinger Deployment Checklist (Manual Action Required)

### A. Optional Environment Variables (Hostinger / Production Environment)
- `GOOGLE_SITE_VERIFICATION`: Paste only the verification token string if using HTML meta tag verification (already wired into `app/layout.tsx`).
- `NEXT_PUBLIC_GA_ID`: Add your real GA4 Measurement ID (e.g., `G-XXXXXXXXXX`) when ready to activate Google Analytics 4.

### B. Google Search Console & Hostinger DNS Setup
1. **Add Property in Google Search Console:**
   - Open [Google Search Console](https://search.google.com/search-console) → **Add property** → choose **Domain** → enter `universalcentralschool.in` → copy the `google-site-verification=...` TXT value.
2. **Add TXT Record in Hostinger DNS Zone Editor:**
   - Log in to Hostinger hPanel → **Domains** → `universalcentralschool.in` → **DNS / Nameservers** → **Manage DNS records**.
   - Create a `TXT` record with Host/Name `@`, TXT value = the copied `google-site-verification=...` string, and default TTL → Save.
3. **Verify Ownership:**
   - Wait for DNS propagation (usually 5–30 minutes) and click **Verify** in Google Search Console.
4. **Submit Sitemap:**
   - In Search Console → **Sitemaps** → submit `https://universalcentralschool.in/sitemap.xml` and confirm status shows **Success**.
5. **Inspect & Request Indexing:**
   - Use **URL Inspection** to test live URLs for `/`, `/admissions`, `/academics`, `/about`, `/contact`, `/student-life`, `/achievements`, `/gallery`, and `/alumni`, and click **Request Indexing** on key landing pages.
6. **Enforce Primary Hostname Redirect:**
   - In Hostinger domain settings, verify `www.universalcentralschool.in` redirects cleanly via `301` to `https://universalcentralschool.in` (and ensure any temporary Hostinger preview domain is disabled or not promoted).
7. **Monitor Core Web Vitals & Indexing:**
   - Review Search Console → **Pages** (indexing coverage), **Core Web Vitals**, and **Enhancements** (FAQ & Breadcrumbs) over the weeks following deployment.
8. **Troubleshoot Errors:**
   - If a URL shows *Discovered – currently not indexed* or *Crawled – currently not indexed*, inspect the live URL test screenshot, confirm canonical matches `https://universalcentralschool.in/...`, and ensure DNS/SSL on Hostinger returns HTTP `200`.

---

## 10. Optional Future Improvements

- Claim and optimize **Google Business Profile** listings for both Mahabubnagar branches (Mettugadda and Sri Ramakrishna Colony, Yenugonda) with verified photos, hours, and exact coordinates—this is the single highest-impact lever for local "schools in Mahabubnagar" map pack visibility.
- Add verified Principal portrait & biography to `/about` and `Person` JSON-LD once approved by school leadership.
- Run a post-deployment Lighthouse audit on the live `https://universalcentralschool.in` domain to record production Core Web Vitals baselines.
