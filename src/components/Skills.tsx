import { Reveal } from './Reveal'
import { skillGroups } from '../data/profile'
import type { SkillLevel } from '../data/profile'

const levelTone: Record<SkillLevel, string> = {
  Beginner: 'tone-beginner',
  'Currently learning': 'tone-learning',
  'Concepts only': 'tone-concepts',
  Tool: 'tone-tool',
}

export function Skills() {
  return (
    <section className="section section-alt" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Skills</p>
          <h2 className="section-heading" id="skills-heading">
            An honest look at{' '}
            <span className="muted">what I'm building.</span>
          </h2>
          <p className="section-intro">
            I'm early in my technical journey and intentional about how I represent it. These are the tools and areas I've actually studied or practiced — with clear context on where I stand.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} delay={Math.min(i * 0.06, 0.2)}>
              <article className="card skill-card">
                <p className="skill-group-title">{group.title}</p>
                <p className="skill-group-desc">{group.description}</p>
                <ul className="skill-list">
                  {group.skills.map((skill) => (
                    <li className="skill-item" key={skill.name}>
                      <div className="skill-item-top">
                        <span className="skill-name">{skill.name}</span>
                        <span className={`skill-level ${levelTone[skill.level]}`}>{skill.level}</span>
                      </div>
                      <p className="skill-note">{skill.note}</p>
                    </li>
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
