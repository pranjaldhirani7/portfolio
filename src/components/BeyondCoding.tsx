import { Camera, Compass, Languages, Mic, Palette, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'
import { beyondCoding } from '../data/profile'

const icons = [Compass, Languages, Camera, Palette, Mic, Sparkles]

export function BeyondCoding() {
  return (
    <section className="section section-alt" id="beyond" aria-labelledby="beyond-heading">
      <div className="container">
        <Reveal>
          <p className="section-label">Beyond coding</p>
          <h2 className="section-heading" id="beyond-heading">
            More than{' '}
            <span className="muted">just syntax.</span>
          </h2>
          <p className="section-intro">{beyondCoding.intro}</p>
        </Reveal>

        <div className="beyond-grid">
          {beyondCoding.interests.map((item, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={item.title} delay={Math.min(i * 0.05, 0.2)}>
                <article className="card beyond-card">
                  <div className="beyond-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="beyond-title">{item.title}</h3>
                  <p className="beyond-desc">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
