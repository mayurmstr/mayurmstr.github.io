import { ArrowRight } from 'lucide-react';
import { agents, projects } from '../data/work';
import { enquiryHref, site } from '../data/site';

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-ring" aria-hidden="true" />
      <div className="container hero-inner">
        <h1 id="hero-title">
          Software, built end to end — <mark>and proven to work.</mark>
        </h1>
        <p className="hero-sub">
          Web apps, APIs, test automation and AI agents for teams that need software they can trust
          in production. Every project ships with tests, CI and documentation.
        </p>
        <div className="actions">
          <a className="button button-primary" href={enquiryHref}>
            Discuss your project
          </a>
          <a className="button button-ghost" href="#work">
            See work <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <dl className="facts">
          <div>
            <dt>{site.yearsExperience} yrs</dt>
            <dd>in software engineering</dd>
          </div>
          <div>
            <dt>{projects.length + agents.length}</dt>
            <dd>open-source projects</dd>
          </div>
          <div>
            <dt>Remote</dt>
            <dd>
              from {site.locality}, {site.countryName}
            </dd>
          </div>
          <div>
            <dt>Led by</dt>
            <dd>{site.founder}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
