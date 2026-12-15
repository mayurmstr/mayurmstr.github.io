import { SectionHead } from '../components/SectionHead';
import { background, bio, education, skillGroups } from '../data/about';
import { site } from '../data/site';

export function About() {
  return (
    <section id="about" className="section section-white" aria-labelledby="about-title">
      <div className="container">
        <SectionHead
          id="about"
          kicker={`About ${site.founder}`}
          title={`${site.yearsExperience} years of building and testing software.`}
        />
        <div className="about-grid">
          <div className="prose">
            {bio.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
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
  );
}
