import react from '@vitejs/plugin-react';
import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import { resolveSiteUrl } from './src/data/site.ts';
import { llmsFullTxt, llmsTxt, robotsTxt, sitemapXml } from './src/seo/files.ts';
import { headTags } from './src/seo/head.ts';

/**
 * Injects SEO <head> tags (title, meta, Open Graph, JSON-LD) and emits robots.txt, sitemap.xml,
 * llms.txt and llms-full.txt, all generated from src/data so they always agree with the page.
 */
function seo(siteUrl: string): Plugin {
  return {
    name: 'software-mistry-seo',
    transformIndexHtml: (html) => html.replace('<!--seo-head-->', headTags(siteUrl)),
    generateBundle() {
      if (this.environment.config.build.ssr) return;
      const files: Record<string, string> = {
        'robots.txt': robotsTxt(siteUrl),
        'sitemap.xml': sitemapXml(siteUrl),
        'llms.txt': llmsTxt(siteUrl),
        'llms-full.txt': llmsFullTxt(siteUrl),
      };
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source });
      }
    },
  };
}

export default defineConfig(({ mode, isPreview }) => {
  const siteUrl = resolveSiteUrl(loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL);
  return {
    // Served from the domain root (user site or custom domain).
    base: '/',
    // Built pages are separate files, so unknown addresses must be a 404 and not the home page.
    appType: isPreview ? 'mpa' : 'spa',
    plugins: [react(), seo(siteUrl)],
    build: { target: 'es2022' },
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}'],
      css: false,
      restoreMocks: true,
    },
  };
});
