import { CtaBand } from '../components/CtaBand';
import { PageHero } from '../components/PageHero';
import { SectionHead } from '../components/SectionHead';
import { background, bio, education, skillGroups, story } from '../data/about';
import type { Page } from '../data/pages';
import { principles } from '../data/process';
import { site } from '../data/site';

export function AboutPage({ page }: { page: Page }) {
  return (
    <>
      <PageHero
        page={page}
        title="We build software the way a good craftsman would."
        intro={`${site.brand} is a small, founder-led software company from ${site.locality}, ${site.countryName}, working with teams worldwide.`}
      />
      <section className="section" aria-labelledby="story-title">
        <div className="container about-grid">
          <SectionHead id="story" kicker="Our story" title="Small on purpose." />
          <div className="prose">
            {story.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="values-title">
        <div className="container">
          <SectionHead id="values" kicker="Our principles" title="What we stand by." />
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

      <section id="founder" className="section" aria-labelledby="founder-title">
        <div className="container">
          <SectionHead
            id="founder"
            kicker={site.founderTitle}
            title={`${site.founder}: ${site.yearsExperience} years of building and testing software.`}
          />
          <div className="about-grid">
            <div className="prose">
              {bio.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
              <p>
                <a href={site.linkedin}>LinkedIn profile</a>
              </p>
            </div>
            <div>
              <h3 className="small-heading">Background</h3>
              <ul className="background">
                {background.map((r) => (
                  <li key={r.org} className="card role-card">
                    <p className="role">
                      <strong>{r.role}</strong>, {r.org}
                    </p>
                    <p className="period">{r.period}</p>
                    <ul className="plain-list">
                      {r.points.map((pt) => (
                        <li key={pt.slice(0, 32)}>{pt}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <p className="education">{education}</p>
            </div>
          </div>
          <h3 className="small-heading">Skills</h3>
          <dl className="skills">
            {skillGroups.map((g) => (
              <div key={g.area}>
                <dt>{g.area}</dt>
                <dd>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
