import { Mail } from 'lucide-react';
import { FaqList } from '../components/FaqList';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import { faqs } from '../data/faq';
import type { Page } from '../data/pages';
import { enquiryHref, site } from '../data/site';

const HELPFUL = [
  'What you want to build, test or fix',
  'What exists today, if anything',
  'When you need it, and why then',
  'Any limits on budget, technology or data',
];

export function ContactPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero
        page={page}
        title="Tell us about your project."
        intro="A short email is enough to start. We will reply with a few questions and a time for a discovery call."
      >
        <div className="actions">
          <a className="button button-primary" href={enquiryHref}>
            <Mail size={16} aria-hidden="true" /> {site.email}
          </a>
        </div>
      </PageHero>
      <section className="section" aria-label="Contact details">
        <div className="container card-grid two">
          <div className="card">
            <h2 className="card-title">What helps us answer well</h2>
            <ul className="plain-list">
              {HELPFUL.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="card-note">
              Not sure yet? Write anyway. Please leave out passwords and customer data.
            </p>
          </div>
          <div className="card">
            <h2 className="card-title">Where to find us</h2>
            <dl className="contact-list">
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={enquiryHref}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>
                  {site.locality}, {site.region}, {site.countryName}. We work remotely.
                </dd>
              </div>
              <div>
                <dt>Time zone</dt>
                <dd>{site.timezone}</dd>
              </div>
              <div>
                <dt>Online</dt>
                <dd className="related">
                  <a href={site.linkedin}>
                    <LinkedInIcon size={16} /> LinkedIn
                  </a>
                  <a href={site.github}>
                    <GitHubIcon size={16} /> GitHub
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <section id="faq" className="section section-white" aria-labelledby="faq-title">
        <div className="container narrow">
          <SectionHead id="faq" kicker="FAQ" title="Before you write." />
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  );
}
