# InfoTak Solutions — website redesign

A React + Vite corporate website redesign built from the supplied project brief and researched public company information.

## What is included

- Cinematic introduction with a skip control, once-per-browser-session behaviour and replay control in the footer.
- Responsive sticky navigation, seven-solution mega-menu, mobile navigation and saved light/dark theme.
- Editorial homepage with a connected-systems visual, interactive seven-node ecosystem, solution portfolio, company story, principles, process, potential industries and enquiry section.
- Seven dedicated solution routes under `/solutions/:slug`, each with its own accent, interface preview, feature list, benefits, FAQs and content-verification note.
- Illustrative software previews for ERP, CRM, call automation, hardware integration, mobile apps, BMS and healthcare management. The previews are mock interfaces, not screenshots of existing InfoTak products.
- Contact enquiry form with required-field validation that prepares an email in the visitor's mail application. It does not claim to submit to a server.
- 404 route, page metadata, Open Graph tags, robots.txt and sitemap.xml.
- Reduced-motion CSS support and keyboard-accessible controls.

## Public company information used

The current InfoTak website identifies Harshini S as Founder and CEO, publishes the tagline “Building Tomorrow’s Tech Today!”, and describes web development, app development, product development, IT consultancy, software development, AI building and hardware integration. It publishes `infotaksolutions@gmail.com` and `+91 98848 61447`. The LinkedIn company page identifies Chennai as headquarters.

The project uses the current public logo and founder-photo URLs as remote image sources:

- `https://www.infotaksolutions.com/infotak-silutions-chennai-logo.png`
- `https://www.infotaksolutions.com/harshini-s-founder-infotak-soutions.jpg`

For a production handover, obtain permission and place approved copies in `public/assets/`, then update `src/data/solutions.js` to use local paths. The current image sources remain hosted by the existing website and therefore require internet access.

## Solution-content verification notes

The current company website mentions ERP and CRM under software-development options, describes mobile application development and hardware integration, and references smart-building solutions. It does **not** publish Call Automation, a dedicated BMS product, or Healthcare Management as standalone services. The relevant detail pages are labelled accordingly so company approval is required before those pages are represented as confirmed offerings.

## Install and run (Windows PowerShell)

Open PowerShell in the project folder (the folder containing `package.json`):

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

Build for production:

```powershell
npm.cmd run build
npm.cmd run preview
```

The production files are generated in `dist/`.

## Before publishing

1. Ask InfoTak to approve all seven service descriptions, the six-stage process, target-industry language and the illustrative product-preview concepts.
2. Confirm the latest contact information and official social profiles.
3. Download approved logo and founder assets into `public/assets/` and update their paths to remove the remote image dependency.
4. Connect the enquiry form to an approved email service or backend if server-side submission is required. Until then, it intentionally opens the visitor's email application.
5. Replace the sitemap's example production URLs with the final canonical domain and configure SPA route fallback on the selected host.
6. Have the company review accessibility, privacy, security, legal and healthcare-related language before launch.

## Stack

- React 19
- Vite 6
- React Router 7
- Framer Motion
- Lucide React
- Custom CSS design system

No paid APIs or backend are required for this frontend build.
