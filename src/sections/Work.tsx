import { ArrowUpRight } from 'lucide-react';
import { Diagram } from '../components/Diagram';
import { SectionHead } from '../components/SectionHead';
import { agentArchitecture, agents, projects, testAgentFlow } from '../data/work';

export function Work() {
  return (
    <section id="work" className="section section-white" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work"
          kicker="Selected work"
          title="Work you can inspect, not just read about."
        >
          <p>
            Each project runs its tests in CI and publishes its latest report, so the claims on this
            page can be checked.
          </p>
        </SectionHead>

        <div className="projects">
          {projects.map((p, i) => (
            <article key={p.name} className="project" aria-labelledby={`project-${i}`}>
              <div className="project-media">
                <img
                  src={p.image.src}
                  alt={p.image.alt}
                  width={p.image.width}
                  height={p.image.height}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
              <div className="project-body">
                <p className="project-kind">{p.kind}</p>
                <h3 id={`project-${i}`}>{p.name}</h3>
                <p>{p.description}</p>
                <ul className="chips" aria-label="Stack">
                  {p.stack.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <p className="links">
                  <a href={p.repo}>
                    Source code<span className="sr-only"> for {p.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  <a href={p.report.url}>
                    {p.report.label}
                    <span className="sr-only"> for {p.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="agents">
        <div className="container">
          <p className="kicker kicker-on-dark">How AI agents are built here</p>
          <h3 className="statement">Narrow tools, automated checks, a person in the loop.</h3>
          <div className="agent-grid">
            <div className="agent-item">
              <Diagram spec={agentArchitecture} />
              <p>
                Every agent follows the same shape: narrow tools, automated checks on every result,
                and a person approving anything consequential.
              </p>
            </div>
            <div className="agent-item">
              <Diagram spec={testAgentFlow} />
              <p>
                The AI Playwright Test Agent applies it to testing: rules first, the model only when
                a step needs judgement, and assertions that are never healed away.
              </p>
            </div>
          </div>
          <div className="agent-demos" id="agents">
            <h3 className="agent-demos-title">Four agents you can run today</h3>
            <p className="agent-demos-lead">
              Open source and built on Claude. Each runs offline in a labelled demo mode, ships with
              an evaluation suite, and has its safety rules enforced in code, not just in a prompt.
            </p>
            <div className="agent-cards">
              {agents.map((a) => (
                <article key={a.id} className="agent-card" aria-labelledby={`agent-${a.id}`}>
                  <div className="agent-card-media">
                    <img
                      src={a.image.src}
                      alt={a.image.alt}
                      width={a.image.width}
                      height={a.image.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="agent-card-body">
                    <p className="project-kind">{a.tagline}</p>
                    <h4 id={`agent-${a.id}`}>{a.name}</h4>
                    <p>{a.description}</p>
                    <p className="agent-safety">
                      <strong>Safety: </strong>
                      {a.safety}
                    </p>
                    <ul className="chips" aria-label="Stack">
                      {a.stack.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <p className="links">
                      <a href={a.repo}>
                        Source code<span className="sr-only"> for {a.name}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
