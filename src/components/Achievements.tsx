import { Award } from 'lucide-react'
import { Reveal } from './Reveal'
import { achievements } from '../data/profile'

export function Achievements() {
  return (
    <section className="section" id="achievements" aria-labelledby="achievements-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Achievements</p>
          <h2 className="section-heading" id="achievements-heading">
            Milestones,{' '}
            <span className="muted">earned over time.</span>
          </h2>
          <p className="section-intro">
            I’m focused on building real skills and meaningful work. This space is reserved for verified achievements and certifications as I earn them.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="card achievements-card">
            <div className="achievements-icon" aria-hidden="true">
              <Award size={22} />
            </div>
            <div>
              <p className="achievements-title">No certifications added yet</p>
              <p className="achievements-text">{achievements.placeholder}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
