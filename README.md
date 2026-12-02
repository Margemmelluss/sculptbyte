# SculptByte

A static, multi-page website for SculptByte in Nepal. Vite renders shared templates into semantic HTML at build time. CSS handles layout and motion. Small JavaScript modules handle the mobile menu, portfolio filters, plan selection and enquiry form. The production site runs on any root-domain static host.

## Local development

Use Node.js 22.12 or later and npm. From the repository root run:

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The HTML entry files are build templates and should be served through Vite during development.

## Production

```sh
npm run build
npm run preview
```

The deployable site is in `dist/`, including rendered HTML, optimised artwork, local fonts, robots.txt and sitemap.xml. Production JavaScript source maps are disabled. The preview command serves that build locally.

## Cloudflare Pages and custom domain

1. In Cloudflare Pages, create a Git-connected project and select this repository with production branch `main`.
2. Use the repository root, build command `npm run build`, output directory `dist`, and build environment variable `NODE_VERSION=22`.
3. Configure the optional enquiry service below before building if you want direct delivery.
4. Deploy and check the Pages address. Open Pricing, choose each package and verify the selected option in Contact.
5. In Pages → Custom domains add `sculptbyte.tech`. For the apex domain, add its DNS zone to your Cloudflare account and complete Cloudflare’s nameserver instructions at your registrar. Preserve mail and other existing DNS records. Follow the verification prompts and check HTTPS once the domain shows active.

For another static host, upload the contents of `dist/` at the domain root. Serve each generated HTML file at its own path.

## Enquiries and contact channels

By default the form validates the fields and prepares an email to the official address. The visitor opens the draft in a configured mail app and sends it. No server receives form data in this mode. The direct email link also works independently.

For direct delivery, create a Formspree form connected to SculptByte’s inbox, verify the recipient in Formspree and copy the public form ID from its endpoint. Set `VITE_FORMSPREE_ID` in Cloudflare Pages’ build variables (or in an ignored local `.env.local` file). Use just the ID, then rebuild. The submit button switches to **Send enquiry**. Configure allowed origins and spam controls in Formspree as appropriate. Send a consented test enquiry from the deployed domain and check both the delivery result and receiving inbox. Provider quotas apply. Only the public form ID belongs in this variable. Never store a provider account token in a Vite variable.

If direct delivery fails, the form retains the entered details and offers an email draft. Social profile names display as text until you add verified URLs.

## Updating the site

- **Business content** lives in `src/content.js`. Edit package prices, renewal fees, stable plan IDs, scopes, descriptions, recommendations, service copy, project entries, FAQs and contact channels here. Prices are numeric NPR values. A null renewal means a one-time package.
- **Portfolio** entries take a category from `workCategories`, a verified live URL and a preview image placed in `public/assets/`. Categories without published projects display an empty state.
- **Layouts and business policies** live in `src/pages.js`. Shared navigation, footer, plan cards, pricing comparison and enquiry options are rendered at build time. Update policy wording when business terms change.
- **Visuals** are styled in `src/style.css`. The provided logo was extracted from the brand flyer using its embedded transparency. The hero uses an original rendered sculpture inside a CSS website mockup. The portfolio preview is a screenshot of the actual SK Trading & Filter House website. Bundled font licences are in `public/assets/`.
- **Interactions** are in `src/site.js`. Page titles, descriptions and page templates feed `vite.config.js` for canonical URLs, Open Graph metadata, Organization structured data and sitemap output.
- Update `brand.url` if the production origin changes. Retain existing plan IDs to preserve old enquiry links.

## Checking a release

Build and serve the production output. Check navigation at mobile, tablet and desktop widths, keyboard focus, reduced-motion mode, live project URLs and all five plan-to-form links. Check required fields, email validation and the relevant delivery mode. The CSS permits horizontal scrolling within the comparison table on narrow devices.
