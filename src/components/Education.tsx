import { BookOpen } from 'lucide-react'
import { Reveal } from './Reveal'
import { education } from '../data/profile'

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Education</p>
          <h2 className="section-heading" id="education-heading">
            Learning with{' '}
            <span className="muted">purpose and structure.</span>
          </h2>
          <p className="section-intro">{education.note}</p>
        </Reveal>

        <Reveal className="education-feature card" delay={0.08}>
          <div className="education-feature-main">
            <div className="education-icon" aria-hidden="true">
              <BookOpen size={22} />
            </div>
            <div>
              <p className="eyebrow" style={{ marginBottom: 10 }}>{education.institution}</p>
              <h3 className="education-program">{education.program}</h3>
              <p className="education-meta">
                {education.duration} <span className="meta-sep" aria-hidden="true">/</span> {education.started}
              </p>
            </div>
          </div>
          <div className="education-status">
            <span className="status-dot" aria-hidden="true" />
            <span>{education.status}</span>
          </div>
        </Reveal>

        <div className="education-grid">
          {education.subjects.map((subject, i) => (
            <Reveal key={subject.name} delay={Math.min(i * 0.06, 0.24)}>
              <article className="card subject-card">
                <div className="subject-top">
                  <h3 className="subject-name">{subject.name}</h3>
                  <span className="pill pill-accent">{subject.status}</span>
                </div>
                <p className="subject-desc">{subject.description}</p>
                <ul className="subject-topics">
                  {subject.topics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
