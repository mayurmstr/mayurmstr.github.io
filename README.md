# Software Mistry

Website of **Software Mistry**, which builds software and AI agents, and tests web, mobile and AI
software. Founder and lead engineer: Mayur Mistry (Pune, India,
working worldwide).

Live at **https://softwaremistry.in**. See [Hosting](#hosting).

The site has about 30 pages: Home, Services (13 service pages), Work (8 case studies), Insights
(articles), About, Contact, Privacy policy and a 404 page. Every page is **prerendered to its own
static HTML file** at build time, so search engines and AI crawlers get the full text without
running JavaScript. React then hydrates it in the browser.

## Stack

- [Vite](https://vite.dev), React 19 and TypeScript in strict mode (`noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`).
- One plain-CSS stylesheet with design tokens (`src/styles/site.css`), using the system font
  stack and no web fonts. The look is "bold split": navy (`#0b1b3a`) and cream sections, a lime
  (`#c6f24e`) accent and heavy headings. Lime is only used on navy, or behind navy text, to stay
  WCAG AA. There is one fixed theme and no separate dark mode.
- Diagrams are static, hand-written SVG. There is no chart library.
- No runtime API calls, no tracking and no secrets in the bundle.
- Tooling:
  - Vitest and Testing Library for unit tests.
  - Playwright for e2e tests.
  - ESLint (flat config, typescript-eslint, react-hooks) and Prettier.
- Deployed from GitHub Actions to GitHub Pages.

## Scripts

| Script             | What it does                                                               |
| ------------------ | -------------------------------------------------------------------------- |
| `npm run dev`      | Dev server on http://localhost:5173 (client-rendered).                     |
| `npm run build`    | Client build, then SSR build, then prerender into `dist/index.html`.       |
| `npm run preview`  | Serves `dist/` on http://localhost:4173.                                   |
| `npm run check`    | Typecheck, lint and format check.                                          |
| `npm test`         | Unit tests (Vitest).                                                       |
| `npm run test:e2e` | Playwright tests against `vite preview` on port 4180 (desktop and mobile). |
| `npm run images`   | Regenerates favicons and `og.png` from `public/logo-mark.svg` (Chromium).  |
| `npm run format`   | Formats everything with Prettier.                                          |

Requires Node 22 (see `.nvmrc`). The scripts are TypeScript run natively by Node.

## Structure

```
src/
  data/        all copy: servicePages, caseStudies, articles, about, faq, privacy, site, work
    pages.ts   the list of every page: address, title, description and parent
  pages/       one component per kind of page
  components/  Nav, Footer, PageHero, Cards, FaqList, Diagram, Logo, ...
  seo/         head.ts, structuredData.ts, files.ts (robots, sitemap, llms.txt)
  Root.tsx           picks the page for an address
  entry-server.tsx   renderToString entry used for prerendering
  main.tsx           hydrates the prerendered HTML
scripts/
  prerender.ts        writes one HTML file per page into dist/
  generate-images.ts  og.png and favicons
e2e/site.spec.ts      Playwright tests
```

**To add a service, case study or article**, add an entry to `servicePages.ts`, `caseStudies.ts` or
`articles.ts`. Its page, menu link, sitemap entry, structured data and `llms.txt` line are created
from that entry.

**Logo:** the mark has one source file, `public/logo-mark.svg`. `src/components/Logo.tsx`
inlines it next to the "Software Mistry" wordmark, in the header and the footer. To change it,
replace that file, adjust `.logo-mark svg { height }` in `site.css` if needed, and run
`npm run images` to regenerate `favicon.svg`, the PNG favicons and `og.png`.

To change any wording, edit `src/data/*`. The pages, JSON-LD and `llms.txt` are all generated from
those files, so they cannot drift apart.

## How prerendering works

1. `vite build` builds the client bundle. The `seo` plugin in `vite.config.ts` writes the home page
   head tags and emits `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`.
2. `vite build --ssr src/entry-server.tsx` builds a server-render entry into `dist-ssr/`.
3. `scripts/prerender.ts` writes every page in `pages.ts` to its own `index.html` with its own head
   tags, plus `404.html`. It then deletes `dist-ssr/`.
4. In the browser, `main.tsx` calls `hydrateRoot` on the existing markup.

## SEO and AI discoverability (GEO)

- Each page has its own title (60 characters at most), description (160 at most), canonical URL,
  Open Graph tags and one `h1`.
- JSON-LD describes what the page shows: `ProfessionalService`, `Person` and `WebSite` on the home
  page, `Service` and `FAQPage` on service pages, `SoftwareSourceCode` on case studies,
  `BlogPosting` on articles, and `BreadcrumbList` on every page below the home page.
- `robots.txt` allows everyone and names the main AI crawlers. It points to the sitemap.
- `llms.txt` follows the [llmstxt.org](https://llmstxt.org) format. `llms-full.txt` holds the text
  of the whole site.

### Site URL

Every absolute URL (canonical, Open Graph, sitemap, JSON-LD, robots and llms) comes from
`resolveSiteUrl()` in `src/data/site.ts`. The default is `https://softwaremistry.in`; set
`VITE_SITE_URL` at build time to override it.

### Hosting

The site is served from `https://softwaremistry.in` on Hostinger: Node 22.18 or newer, build
command `npm run build`, output folder `dist`. `public/.htaccess` redirects `www` to the bare
domain, sets the 404 page and a few headers.

GitHub Actions also publishes a copy to GitHub Pages. Its canonical URL points to
`softwaremistry.in`, so search engines treat that as the main site.

To move to another domain, change `DEFAULT_SITE_URL` in `src/data/site.ts`.

### Post-launch checklist

- [ ] Verify the site in **Google Search Console** (a DNS TXT record is easiest once the domain
      is live) and submit `/sitemap.xml`.
- [ ] Verify the site in **Bing Webmaster Tools**, which can import from Search Console, and
      submit the sitemap. Bing also feeds ChatGPT search and Copilot.
- [ ] Validate the structured data with Google's
      [Rich Results Test](https://search.google.com/test/rich-results) and the
      [Schema Markup Validator](https://validator.schema.org).
- [ ] Check the Open Graph preview with the LinkedIn Post Inspector.
- [ ] Use the same name, "Software Mistry", on LinkedIn and GitHub profiles and link them to the
      site. Consistent `sameAs` profiles help AI assistants resolve the entity.
- [ ] Update `lastUpdated` in `src/data/site.ts` when content changes. It feeds the sitemap.

## Tests

- **Unit** (`npm test`) runs over every page: no forbidden strings, one `h1`, unique ids, images
  with alt text, internal links that lead to real pages, title and description length, canonical
  URLs, and FAQ structured data that matches the visible FAQ.
- **E2E** (`npm run test:e2e`) opens every page on desktop and mobile: no console errors, no
  third-party requests or cookies (the privacy policy promises this) and no horizontal overflow. It
  also covers the menus, the FAQ, the 404 page and reduced motion.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main`. It does the following:

1. Runs check, unit tests and the build with prerendering.
2. Runs the Playwright e2e tests and uploads the report if they fail.
3. Publishes `dist/` to GitHub Pages.

Pull requests run the same checks without deploying.

## License

MIT. See [LICENSE](LICENSE).
