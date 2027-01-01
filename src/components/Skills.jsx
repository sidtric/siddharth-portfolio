import { skills } from '../data/portfolio.js'
export default function Skills() {
  return <section className="section-block section-tint" id="skills"><div className="section-shell">
    <div className="section-row skills-heading"><h2>Technical Skills<span className="accent">.</span></h2></div>
    <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.category}><div className="skill-card-top"><span className="skill-number">0{i + 1}</span></div><h3>{group.category}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></article>)}</div>
  </div></section>
}
