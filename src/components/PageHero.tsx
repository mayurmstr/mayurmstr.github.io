import type { ReactNode } from 'react';
import { breadcrumbs, type Page } from '../data/pages';

interface Props {
  page: Page;
  title: string;
  intro?: string;
  children?: ReactNode;
}

/** Navy header of every page except the home page: breadcrumb, h1, introduction and buttons. */
export function PageHero({ page, title, intro, children }: Props) {
  const crumbs = breadcrumbs(page);
  return (
    <section className="hero page-hero" aria-labelledby="hero-title">
      <div className="hero-ring" aria-hidden="true" />
      <div className="container hero-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol>
            {crumbs.map((c) => (
              <li key={c.path} aria-current={c.path === page.path ? 'page' : undefined}>
                {c.path === page.path ? c.name : <a href={c.path}>{c.name}</a>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 id="hero-title">{title}</h1>
        {intro && <p className="hero-sub">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
