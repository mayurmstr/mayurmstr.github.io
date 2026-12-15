import { Logo } from '../components/Logo';
import { site } from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Logo />
        <p>
          © 2026 {site.brand} · {site.founder} · {site.locality}, {site.countryName}
        </p>
        <p>
          Built with React, TypeScript &amp; Vite · <a href={site.sourceUrl}>Source on GitHub</a>
        </p>
      </div>
    </footer>
  );
}
