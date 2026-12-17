import { serviceGroups, servicePages, servicePath } from '../data/servicePages';
import { navItems, site } from '../data/site';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Logo />
          <p>{site.tagline}.</p>
          <p>
            {site.locality}, {site.countryName}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="footer-social">
            <a href={site.linkedin}>
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            <a href={site.github}>
              <GitHubIcon size={16} /> GitHub
            </a>
          </p>
        </div>
        {serviceGroups.map((g) => (
          <nav key={g.id} aria-label={`${g.name} services`}>
            <h2>{g.name}</h2>
            <ul>
              {servicePages
                .filter((s) => s.group === g.id)
                .map((s) => (
                  <li key={s.slug}>
                    <a href={servicePath(s.slug)}>{s.name}</a>
                  </li>
                ))}
            </ul>
          </nav>
        ))}
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {navItems.map((n) => (
              <li key={n.path}>
                <a href={n.path}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 {site.brand}</p>
        <p>
          <a href="/privacy/">Privacy policy</a>
        </p>
      </div>
    </footer>
  );
}
