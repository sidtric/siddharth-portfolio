import { ArrowUpRight, Github, Globe2 } from './Icon.jsx'
import { projects } from '../data/portfolio.js'

function ProjectLink({ href, label, icon: Icon = Github }) {
  return href
    ? <a className="project-link" href={href} target="_blank" rel="noreferrer"><Icon size={15} /> {label} <ArrowUpRight size={14} /></a>
    : null
}

export default function Projects() {
  return <section className="section-shell section-block" id="projects">
    <div className="section-row project-heading"><h2>Projects<span className="accent">.</span></h2></div>
    <div className="projects-list">{projects.map(project => <article className="project-card" key={project.number}>
      <header className="project-card-header"><span className="project-number">{project.number}</span><div className="project-meta"><span>FEATURED PROJECT</span><span>AI · APPLICATION</span></div></header>
      <div className="project-info">
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p className="project-detail">{project.details}</p>
        <div className="project-tags" aria-label="Technology stack">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-actions"><ProjectLink href={project.github} label="GitHub repository" />{project.demo && <ProjectLink href={project.demo} label="Live demo" icon={Globe2} />}</div>
      </div>
    </article>)}</div>
  </section>
}
