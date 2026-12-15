import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/Icons';
import { enquiryHref, site } from '../data/site';

export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container narrow">
        <p className="kicker kicker-on-dark">Contact</p>
        <h2 id="contact-title">Tell me about your project.</h2>
        <p className="lead">
          A short email about what you want to build or fix is enough to start. You will get a reply
          with a few questions and a time for a discovery call.
        </p>
        <div className="actions">
          <a className="button button-primary" href={enquiryHref}>
            <Mail size={16} aria-hidden="true" /> {site.email}
          </a>
        </div>
        <ul className="contact-links">
          <li>
            <a href={site.linkedin}>
              <LinkedInIcon size={16} /> LinkedIn
            </a>
          </li>
          <li>
            <a href={site.github}>
              <GitHubIcon size={16} /> GitHub
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
