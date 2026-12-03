# SculptByte

A ten-page Nepali web studio site. The original logo and locally hosted Inter, Orbitron and Devanagari fonts are in `public/assets`. Tiro Devanagari is used for display text and Noto Sans Devanagari for navigation and smaller copy. Font licences sit beside the font files. The Kathmandu workspace image is original illustrative artwork. The SK Trading image is a project screenshot.

## Run locally

Use Node.js 22 and npm. From the repository root:

```sh
npm ci
npm run dev
```

Open http://localhost:5173. Run `npm run build` again after source changes, then refresh. To preview an existing production output, use `npm run preview`.

## Build and check

```sh
npm run build
npm test
```

React components render all ten documents at build time. Visitors receive static HTML, CSS and a small interaction script. React is not shipped to the browser. The output directory is `dist/`. No client source maps are generated. A pull request check exercises navigation, form selection, keyboard controls, category filtering, resource responses, console errors and horizontal overflow at 360, 768 and 1440 pixels.

## Edit site content

- **Business information** — edit `content/studio.mjs` for pages, rates, renewals, contact email, Facebook and Instagram URLs, services, work, process, FAQs and policies. Keep plan IDs stable because links use them for form selection.
- **Projects** — add a screenshot to `public/assets`, then add a project with its actual URL, description, accessible alt text and category IDs. A single project can belong to several categories.
- **Components and styling** — edit `src/render.mjs` and `src/style.css`. Browser interactions live in `src/site.js`. All Nepali interface text is written in Devanagari.
- **Branch-based static hosting** — the root HTML files are generated snapshots for repositories served directly by GitHub Pages. After editing source, run `npm run export:root` and commit the regenerated documents. For a build-based host, publish `dist/`.

## Cloudflare Pages and enquiries

Connect the GitHub repository in Workers & Pages, choose your production branch, set the build command to `npm run build`, set the output directory to `dist` and use Node 22. Keep the project root as the root directory so Pages can discover `functions/api/enquiries.js`. Deploy through Git integration or Wrangler with Functions support.

For database-backed submissions, create a D1 database in your Cloudflare account. When creating a **new empty** database, apply the schema once:

```sh
npx wrangler d1 execute YOUR_DATABASE_NAME --remote --file=migrations/0001_enquiries.sql
```

Bind it to the Pages project with binding name `DB` under Settings → Bindings. Configure preview and production environments separately. Set `ENQUIRY_MODE=database` and rebuild. Cloudflare builds also select database mode automatically when `CF_PAGES` is present. A successful request returns HTTP 201 after insertion. Review enquiries in the Cloudflare D1 console. Database mode does not send email notifications. Keep D1 access restricted to authorised studio staff.

To use Formspree on a build-based host, set `FORMSPREE_ID` to your activated public form ID and rebuild. Formspree takes priority and is identified on the contact page. No private token belongs in this project. On a purely static host without Formspree, use `ENQUIRY_MODE=email`. The button opens the visitor’s email app with a draft, and the visitor must send it to complete the enquiry. The committed root snapshots use email-draft mode. In database or Formspree mode a failed delivery preserves the entered values and offers a prefilled email fallback. The local static preview server does not emulate D1.

## Custom domain

In the Pages project's **Custom domains** section, add `sculptbyte.tech` and, if desired, `www.sculptbyte.tech`. Follow the records that Cloudflare gives for that project. Apex domains on Pages require a Cloudflare-managed zone. Coordinate any change from an existing host before changing DNS. The repository's CNAME is kept intact. If the domain changes, also update `brand.site`, regenerate the HTML, sitemap and robots file, and check canonical and Open Graph URLs.

Cloudflare references: https://developers.cloudflare.com/pages/configuration/custom-domains/ and https://developers.cloudflare.com/pages/functions/bindings/
