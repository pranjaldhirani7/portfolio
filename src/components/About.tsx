import { Reveal } from './Reveal'
import { about } from '../data/profile'

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-heading">
      <div className="container">
        <div className="about-grid">
          <Reveal className="about-left">
            <p className="section-label">About</p>
            <h2 className="section-heading" id="about-heading">
              A curious mind,{' '}
              <span className="muted">building a new path.</span>
            </h2>
            <div className="about-text">
              {about.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal className="about-right" delay={0.12}>
            <div className="about-card card">
              <p className="eyebrow" style={{ marginBottom: 18 }}>At a glance</p>
              <div className="about-highlights">
                {about.highlights.map((h) => (
                  <div className="about-highlight" key={h.label}>
                    <span className="about-highlight-label">{h.label}</span>
                    <span className="about-highlight-value">{h.value}</span>
                  </div>
                ))}
              </div>
              <div className="divider" style={{ margin: '24px 0' }} />
              <p className="eyebrow" style={{ marginBottom: 14 }}>How I work</p>
              <div className="trait-list">
                {about.traits.map((t) => (
                  <span className="pill" key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="about-quote">
              <p className="about-quote-mark" aria-hidden="true">“</p>
              <p className="about-quote-text">
                Setbacks don't define us; our willingness to grow, adapt, and keep moving forward does.
              </p>
              <p className="about-quote-by">— a lesson from my own journey</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
