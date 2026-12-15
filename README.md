# Software Mistry

Website of **Software Mistry**, which builds software end to end: product engineering, test
automation, AI agents and AI evaluation. Founder and lead engineer: Mayur Mistry (Pune, India,
working worldwide).

Live at **https://mayurmstr.github.io/** for now. To move to `softwaremistry.com`, see
[Custom domain](#custom-domain).

It is a single page with these sections: Hero, Services, Selected work, How I work, About, FAQ
and Contact. The page is **prerendered to static HTML** at build time, so search engines and AI
crawlers get the full text without running JavaScript. React then hydrates it in the browser.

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
  data/        all copy: site.ts (brand, URLs), services, work, process, about, faq
  seo/         head.ts (meta + JSON-LD), structuredData.ts, files.ts (robots, sitemap, llms.txt)
  sections/    one component per page section
  components/  Logo, Nav, SectionHead, Diagram, Icons
  hooks/       useMediaQuery, useReducedMotion, useActiveSection
  entry-server.tsx   renderToString entry used for prerendering
  main.tsx           hydrates the prerendered HTML
scripts/
  prerender.ts        injects the SSR output into dist/index.html
  generate-images.ts  og.png and favicons
e2e/site.spec.ts      Playwright tests
```

**Logo:** the mark has one source file, `public/logo-mark.svg`. `src/components/Logo.tsx`
inlines it next to the "Software Mistry" wordmark, in the header and the footer. To change it,
replace that file, adjust `.logo-mark svg { height }` in `site.css` if needed, and run
`npm run images` to regenerate `favicon.svg`, the PNG favicons and `og.png`.

To change any wording, edit `src/data/*`. The page, the JSON-LD, `llms.txt` and the FAQ schema
are all generated from those files, so they cannot drift apart. A unit test enforces this for
the FAQ.

## How prerendering works

1. `vite build` builds the client bundle. The `seo` plugin in `vite.config.ts` writes the head
   tags (title, description, canonical, Open Graph, Twitter and JSON-LD) into `index.html`. It
   also emits `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`.
2. `vite build --ssr src/entry-server.tsx` builds a server-render entry into `dist-ssr/`.
3. `scripts/prerender.ts` renders the app to an HTML string and replaces `<!--app-html-->` in
   `dist/index.html`. It then deletes `dist-ssr/`.
4. In the browser, `main.tsx` calls `hydrateRoot` on the existing markup.

## SEO and AI discoverability (GEO)

- Full content ships in the HTML: about 1,600 words, one `h1` and an `h2` per section.
- The head contains:
  - A title of about 60 characters and a description of about 155.
  - Canonical URL and `robots` meta.
  - Open Graph and Twitter card tags, using a 1200×630 `og.png`.
  - `theme-color` and an SVG favicon plus PNG favicons.
- JSON-LD is a single `@graph` with four nodes:
  - `ProfessionalService`: Software Mistry, with founder, Pune address, areaServed Worldwide
    and an offer catalogue of the four services.
  - `Person`: Mayur Mistry, with job title, `knowsAbout` and `sameAs` for GitHub and LinkedIn.
  - `WebSite`.
  - `FAQPage`: generated from the visible FAQ.
- `robots.txt` allows everyone. It also explicitly allows GPTBot, ChatGPT-User, OAI-SearchBot,
  ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Google-Extended, Bingbot and
  Applebot-Extended, and it points to the sitemap.
- `llms.txt` follows the [llmstxt.org](https://llmstxt.org) format and summarises the practice,
  services, work and contact. `llms-full.txt` holds the complete page text, including the FAQ.

### Site URL

Every absolute URL (canonical, Open Graph, sitemap, JSON-LD, robots and llms) comes from
`resolveSiteUrl()` in `src/data/site.ts`. The default is `https://mayurmstr.github.io`; set
`VITE_SITE_URL` at build time to override it.

### Custom domain

To serve the site from `softwaremistry.com`:

1. Buy the domain and add DNS records for GitHub Pages:
   - Apex domain: `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and
     `185.199.111.153`.
   - `www`: a `CNAME` record to `mayurmstr.github.io`.
2. Add a `public/CNAME` file containing the single line `softwaremistry.com`.
3. In the repository, go to **Settings → Secrets and variables → Actions → Variables** and add
   `SITE_URL` = `https://softwaremistry.com`. The workflow passes it to the build as
   `VITE_SITE_URL`.
4. In **Settings → Pages**, set the custom domain and turn on **Enforce HTTPS**.
5. Rebuild, then check that the canonical URL and the sitemap in the deployed HTML use the new
   domain.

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

- **Unit** (`npm test`) checks the following:
  - Forbidden strings (former employer names, a phone number, internal figures and resume links)
    never appear in the page, head tags or `llms` files.
  - Every nav item has a matching section, and there is exactly one `h1`.
  - The FAQ JSON-LD matches the visible FAQ exactly, and the JSON-LD parses with all four types.
  - `robots.txt` lists the AI crawlers.
  - The prerendered HTML contains every heading.
- **E2E** (`npm run test:e2e`) runs on desktop and on mobile at 390 px. It checks:
  - No console errors and no GitHub API calls.
  - Static HTML served without JavaScript contains every section and the JSON-LD.
  - The SEO files are served.
  - No horizontal overflow.
  - FAQ toggles, nav `aria-current` and the mobile menu (including Escape).
  - Reduced motion disables the hero fade.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main`. It does the following:

1. Runs check, unit tests and the build with prerendering.
2. Runs the Playwright e2e tests and uploads the report if they fail.
3. Publishes `dist/` to GitHub Pages.

Pull requests run the same checks without deploying.

## License

MIT. See [LICENSE](LICENSE).
