import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

const year = new Date().getFullYear()

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="footer-name">{profile.name}</p>
          <p className="footer-tag">Built with curiosity and care.</p>
        </div>

        <div className="footer-links">
          <a href={profile.githubProfile} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.githubRepo} target="_blank" rel="noopener noreferrer">pranjal_dugout</a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>

        <div className="footer-right">
          <p className="footer-copy">&copy; {year} {profile.name}</p>
          <button className="back-to-top" type="button" onClick={scrollTop} aria-label="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  )
}
