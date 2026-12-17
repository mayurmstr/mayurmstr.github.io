import { ArrowRight } from 'lucide-react';
import { ArticleCard, ServiceGroups, WorkCard } from '../components/Cards';
import { CtaBand } from '../components/CtaBand';
import { ProcessSteps } from '../components/ProcessSteps';
import { SectionHead } from '../components/SectionHead';
import { articles } from '../data/articles';
import { caseStudies } from '../data/caseStudies';
import { principles } from '../data/process';
import { site } from '../data/site';

const FEATURED = ['AI Playwright Test Agent', 'Documents Q&A agent', 'LLM Eval Framework'];

export function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-ring" aria-hidden="true" />
        <div className="container hero-inner">
          <h1 id="hero-title">
            Software, built end to end — <mark>and proven to work.</mark>
          </h1>
          <p className="hero-sub">
            We build web apps, APIs and AI agents, and the automated tests that show they can be
            trusted in production.
          </p>
          <div className="actions">
            <a className="button button-primary" href="/contact/">
              Discuss your project
            </a>
            <a className="button button-ghost" href="/work/">
              See our work <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <dl className="facts">
            <div>
              <dt>{site.yearsExperience} yrs</dt>
              <dd>of engineering behind us</dd>
            </div>
            <div>
              <dt>{caseStudies.length}</dt>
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

      <section id="services" className="section" aria-labelledby="services-title">
        <div className="container">
          <SectionHead id="services" kicker="Services" title="What we do.">
            <p>We build software and AI agents, and we test both until they can be relied on.</p>
          </SectionHead>
          <ServiceGroups />
        </div>
      </section>

      <section id="work" className="section section-white" aria-labelledby="work-title">
        <div className="container">
          <SectionHead
            id="work"
            kicker="Our work"
            title="Work you can inspect, not just read about."
          >
            <p>
              Our own products are open source, so you can read the code and the test results before
              you talk to us.
            </p>
          </SectionHead>
          <div className="evidence-grid three">
            {FEATURED.map((name) => (
              <WorkCard key={name} name={name} />
            ))}
          </div>
          <p className="more">
            <a href="/work/">
              See all {caseStudies.length} case studies <ArrowRight size={16} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>

      <section id="process" className="section" aria-labelledby="process-title">
        <div className="container">
          <SectionHead
            id="process"
            kicker="How we work"
            title="From first call to handover, in four clear steps."
          />
          <ProcessSteps />
          <h3 className="small-heading">What you can expect from us</h3>
          <dl className="principles">
            {principles.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="insights" className="section section-white" aria-labelledby="insights-title">
        <div className="container">
          <SectionHead id="insights" kicker="Insights" title="What we have learned." />
          <div className="card-grid article-grid">
            {articles.slice(0, 3).map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          <p className="more">
            <a href="/insights/">
              All articles <ArrowRight size={16} aria-hidden="true" />
            </a>
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
