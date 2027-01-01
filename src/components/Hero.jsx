import { ArrowDown, ArrowUpRight, Github, Linkedin } from './Icon.jsx'
import { profile } from '../data/portfolio.js'

function Social({ href, label, children }) {
  return href
    ? <a className="social-link" href={href} target="_blank" rel="noreferrer">{children}<span>{label}</span></a>
    : <span className="social-link unavailable" title={`${label} URL not added yet`}>{children}<span>{label} · add URL</span></span>
}

export default function Hero() {
  return <section className="hero section-shell" id="home">
    <div className="hero-copy">
      <p className="eyebrow"><span className="status-dot" /> SOFTWARE DEVELOPER · INDIA</p>
      <h1>{profile.name}<span className="accent">.</span></h1>
      <p className="hero-role">{profile.role}</p>
      <p className="hero-summary">I’m {profile.name}. I work across backend systems, full-stack applications, and AI-powered products.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#projects">View Projects <ArrowUpRight size={16} /></a>
        <a
  className="button button-outline"
  href="src/data/siddharthfuloria_resume .pdf"
  download="Siddharth_Fuloria_Resume.pdf"
>
  Download Resume
  <ArrowDown size={15} />
</a>
      </div>
      <div className="hero-socials">
        <span className="social-caption">Connect</span>
        <Social href={profile.github} label="GitHub"><Github size={16} /></Social>
        <Social href={profile.linkedin} label="LinkedIn"><Linkedin size={16} /></Social>
      </div>
    </div>
    <aside className="hero-aside" aria-label="Areas of focus">
      <p className="aside-label">AREAS OF FOCUS</p>
      <ul><li>Backend engineering</li><li>AI & LLM applications</li><li>Full-stack development</li></ul>
      <div className="aside-rule" />
      <p className="aside-note">B.Tech in Computer Science Engineering</p>
    </aside>
  </section>
}
