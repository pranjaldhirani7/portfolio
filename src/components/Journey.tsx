import { Reveal } from './Reveal'
import { journey } from '../data/profile'
import type { JourneyItem } from '../data/profile'

const typeLabel: Record<JourneyItem['type'], string> = {
  education: 'Education',
  milestone: 'Milestone',
  project: 'Project',
  growth: 'Growth',
}

export function Journey() {
  return (
    <section className="section section-alt" id="journey" aria-labelledby="journey-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Journey</p>
          <h2 className="section-heading" id="journey-heading">
            The path so far,{' '}
            <span className="muted">and where it's going.</span>
          </h2>
          <p className="section-intro">
            My journey hasn't been a straight line — and that's what makes it mine. Each step taught me something worth carrying forward.
          </p>
        </Reveal>

        <div className="timeline">
          {journey.map((item, i) => (
            <Reveal key={item.title} delay={Math.min(i * 0.04, 0.25)} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
                {i < journey.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-type">{typeLabel[item.type]}</span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                {item.place && <p className="timeline-place">{item.place}</p>}
                <p className="timeline-desc">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
