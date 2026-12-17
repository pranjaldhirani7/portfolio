import { ArrowUpRight, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from './Reveal'
import { contact, profile } from '../data/profile'

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.515 2.865 8.342 6.839 9.693.5.095.682-.221.682-.492 0-.242-.009-.885-.014-1.737-2.782.62-3.369-1.37-3.369-1.37-.455-1.185-1.11-1.5-1.11-1.5-.908-.637.069-.624.069-.624 1.003.073 1.531 1.056 1.531 1.056.892 1.565 2.341 1.113 2.91.851.091-.662.35-1.113.636-1.369-2.22-.259-4.555-1.139-4.555-5.07 0-1.12.39-2.036 1.029-2.754-.103-.26-.446-1.303.098-2.716 0 0 .84-.275 2.75 1.052A9.38 9.38 0 0 1 12 7.96c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.052 2.748-1.052.546 1.413.202 2.456.1 2.716.64.718 1.028 1.634 1.028 2.754 0 3.941-2.339 4.808-4.566 5.062.359.318.679.944.679 1.902 0 1.373-.012 2.48-.012 2.816 0 .273.18.591.688.491C19.138 20.592 22 16.767 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  )
}

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // fallback: open mail client
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section section-alt" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-left">
            <p className="section-label">Contact</p>
            <h2 className="section-heading" id="contact-heading">
              {contact.headline}
            </h2>
            <p className="section-intro contact-intro">{contact.intro}</p>
            <p className="contact-note">{contact.note}</p>
          </Reveal>

          <Reveal className="contact-right" delay={0.1}>
            <div className="contact-card card">
              <a className="contact-row" href={`mailto:${profile.email}`}>
                <div className="contact-row-icon" aria-hidden="true">
                  <Mail size={20} />
                </div>
                <div className="contact-row-body">
                  <span className="contact-row-label">Email</span>
                  <span className="contact-row-value">{profile.email}</span>
                </div>
                <ArrowUpRight size={18} className="contact-row-arrow" aria-hidden="true" />
              </a>

              <div className="divider" />

              <a
                className="contact-row"
                href={profile.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="contact-row-icon" aria-hidden="true">
                  <GitHubIcon size={20} />
                </div>
                <div className="contact-row-body">
                  <span className="contact-row-label">GitHub</span>
                  <span className="contact-row-value">@pranjaldhirani7</span>
                </div>
                <ArrowUpRight size={18} className="contact-row-arrow" aria-hidden="true" />
              </a>

              <div className="contact-actions">
                <a className="btn btn-primary" href={`mailto:${profile.email}?subject=${encodeURIComponent('Hello Pranjal')}`}>
                  <Mail size={16} aria-hidden="true" /> Send an email
                </a>
                <button className="btn btn-secondary" type="button" onClick={copyEmail}>
                  <Copy size={16} aria-hidden="true" /> {copied ? 'Copied!' : 'Copy email'}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
