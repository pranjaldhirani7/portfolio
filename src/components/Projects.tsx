import { useState } from 'react'
import { ArrowUpRight, ChevronDown, Layers } from 'lucide-react'
import { Reveal } from './Reveal'
import { projects } from '../data/profile'

function GitHubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}

export function Projects() {
  const [open, setOpen] = useState(false)
  const project = projects[0]

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Projects</p>
          <h2 className="section-heading" id="projects-heading">
            Learning by{' '}
            <span className="muted">making real things.</span>
          </h2>
          <p className="section-intro">
            I focus on projects that help me understand how code solves practical problems. Each one is a step forward in how I think, build, and learn.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <article className="project-feature card">
            <div className="project-feature-top">
              <div className="project-feature-left">
                <div className="project-icon" aria-hidden="true">
                  <Layers size={22} />
                </div>
                <div>
                  <div className="project-meta-row">
                    <span className="pill pill-accent">{project.type}</span>
                    <span className="pill">{project.status}</span>
                  </div>
                  <p className="project-label">{project.label}</p>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>
              </div>
              <div className="project-actions">
                <a
                  className="btn btn-secondary"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={16} /> View on GitHub <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="project-tags">
              {project.technologies.map((t) => (
                <span className="pill" key={t}>{t}</span>
              ))}
            </div>

            <div className="project-summary-grid">
              <div className="project-summary-block">
                <p className="eyebrow">The goal</p>
                <p className="project-summary-text">{project.goal}</p>
              </div>
              <div className="project-summary-block">
                <p className="eyebrow">What I learned</p>
                <p className="project-summary-text">{project.learned}</p>
              </div>
            </div>

            <button
              className="project-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="project-details"
            >
              <span>{open ? 'Hide case study details' : 'View case study details'}</span>
              <ChevronDown size={18} className={`project-toggle-icon ${open ? 'open' : ''}`} aria-hidden="true" />
            </button>

            {open && (
              <div className="project-details" id="project-details">
                <div className="project-detail-col">
                  <p className="eyebrow">Key features</p>
                  <ul className="detail-list">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div className="project-detail-col">
                  <p className="eyebrow">My contribution</p>
                  <ul className="detail-list">
                    {project.contribution.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <div className="project-challenge">
                    <p className="eyebrow">Challenge</p>
                    <p className="project-summary-text">{project.challenge}</p>
                  </div>
                </div>
                <p className="project-note">
                  <span className="project-note-label">Note:</span> {project.note}
                </p>
              </div>
            )}
          </article>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="projects-more card">
            <p className="projects-more-title">More to come</p>
            <p className="projects-more-text">
              This is the beginning. As I continue learning and building, I'll add more projects here — with the same honesty about what I built and what I learned.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
