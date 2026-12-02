# SculptByte
Native HTML, CSS and JavaScript. No frontend framework, Vite, external fonts or runtime dependencies. All six HTML pages contain their real content. Open index.html directly or run npm run dev (Node.js required only for optional local serving/build).
 
## Deployment
Cloudflare Pages: production branch main; build command npm run build; output dist; repository root. The build copies the static pages, public assets and src into dist. Existing VITE_FORMSPREE_ID build setting remains supported; FORMSPREE_ID is also accepted. No dependency install is needed (npm ci also works). Alternatively serve the repository's HTML pages with src/ and public/ directories as a static site. Relative paths support GitHub Pages project hosting. Use the custom domain sculptbyte.tech for canonical links.

## Editing
- index.html: studio homepage with the interactive sculpture, featured project and services.
- pricing.html: package cards and comparison table; update both when prices change.
- contact.html: contact details and package choices. Keep plan IDs stable.
- work.html: actual portfolio entries; add cards with data-category.
- terms.html and privacy.html: review business policies before publishing.
- src/style.css: all styles and local fonts; src/site.js: navigation, motion, filters and enquiry handling.
- public/assets/: original logo, licensed fonts, existing project screenshot and artwork.

The default enquiry form prepares an email draft; it does not claim to submit automatically. For direct delivery create and verify a Formspree endpoint and set its public ID as a build variable (not an account token). Test delivery yourself after deploying. Social handles are displayed without unverified links.

## Checks
Run npm run build then npm run preview. Test the six pages, mobile navigation, reduced motion, package links, and email or configured Formspree delivery. The plan comparison table scrolls horizontally on mobile.
