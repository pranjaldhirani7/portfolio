import { Reveal } from './Reveal'
import { goals } from '../data/profile'

export function Goals() {
  return (
    <section className="section" id="goals" aria-labelledby="goals-heading">
      <div className="container">
        <div className="goals-grid">
          <Reveal className="goals-left">
            <p className="section-label">Future goals</p>
            <h2 className="section-heading" id="goals-heading">
              Growing with{' '}
              <span className="muted">direction and intent.</span>
            </h2>
            <p className="section-intro">{goals.intro}</p>
            <div className="goals-motivation card">
              <p className="eyebrow" style={{ marginBottom: 12 }}>What motivates me</p>
              <p className="goals-motivation-text">{goals.motivation}</p>
            </div>
          </Reveal>

          <div className="goals-list">
            {goals.items.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i * 0.06, 0.2)}>
                <article className="goal-item">
                  <div className="goal-marker" aria-hidden="true">
                    <span className="goal-number">0{i + 1}</span>
                  </div>
                  <div className="goal-body">
                    <h3 className="goal-title">{item.title}</h3>
                    <p className="goal-desc">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
