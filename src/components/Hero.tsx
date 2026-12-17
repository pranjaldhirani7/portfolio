import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { profile } from '../data/profile'

export function Hero() {
  const reduce = useReducedMotion()

  const go = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1, delayChildren: 0.1 } },
  }
  const item: Variants = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section className="hero section" id="home" aria-label="Introduction">
      <div className="container hero-grid">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.p className="section-label hero-label" variants={item}>
            Aspiring Software &amp; AI Engineer
          </motion.p>

          <motion.h1 className="hero-name" variants={item}>
            <span className="line">Pranjal</span>
            <span className="line serif-accent">Dhirani.</span>
          </motion.h1>

          <motion.p className="hero-role" variants={item}>
            Building a foundation in code, data, and intelligent systems.
          </motion.p>

          <motion.p className="hero-intro" variants={item}>
            {profile.intro}
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <a
              className="btn btn-primary"
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                go('projects')
              }}
            >
              View my work <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              className="btn btn-secondary"
              href="#about"
              onClick={(e) => {
                e.preventDefault()
                go('about')
              }}
            >
              About me
            </a>
            <a
              className="btn btn-secondary"
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go('contact')
              }}
            >
              Contact
            </a>
            <a
              className="btn btn-ghost"
              href={profile.githubProfile}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div className="hero-meta" variants={item}>
            <div className="hero-meta-item">
              <span className="meta-label">Currently</span>
              <span className="meta-value">AI Diploma @ LiveX</span>
            </div>
            <div className="hero-meta-item">
              <span className="meta-label">Focus</span>
              <span className="meta-value">Python &amp; Data</span>
            </div>
            <div className="hero-meta-item">
              <span className="meta-label">GitHub</span>
              <a
                className="meta-value"
                href={profile.githubProfile}
                target="_blank"
                rel="noopener noreferrer"
              >
                @pranjaldhirani7
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          aria-hidden="true"
        >
          <div className="hero-visual-frame">
            <div className="hero-visual-grid" />
            <div className="hero-orbit hero-orbit-a" />
            <div className="hero-orbit hero-orbit-b" />
            <div className="hero-orbit hero-orbit-c" />
            <div className="hero-node n1" />
            <div className="hero-node n2" />
            <div className="hero-node n3" />
            <div className="hero-initials">
              P<span>.</span>
            </div>
            <div className="hero-visual-caption">
              <p>Learning, building, and growing with intention.</p>
              <span className="caption-mark">pd</span>
            </div>
          </div>
          <div className="hero-float hero-float-a">
            <span className="float-label">Mindset</span>
            <span className="float-value">Curious &amp; determined</span>
          </div>
          <div className="hero-float hero-float-b">
            <span className="float-label">Direction</span>
            <span className="float-value">Software &amp; AI</span>
          </div>
        </motion.div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        <span className="scroll-hint-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
