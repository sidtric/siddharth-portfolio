const roles = [
  {
    title: 'Software Development Engineer',
    period: 'Aug 2026 — Nov 2026 · Full-time',
    points: [
      'Contributed to an AI-powered payout verification system.',
      'Assisted with AI checks that automated approximately 70% of payout verification; remaining cases went through manual review.',
      'Supported backend integration and payout workflow improvements.',
    ],
  },
  {
    title: 'Associate Software Engineer Intern',
    period: 'Feb 2026 — Aug 2026 · Internship',
    points: [
      'Integrated REST APIs into web application features using JavaScript and Node.js.',
      'Implemented UI changes and frontend components with React.js.',
      'Worked on backend API integration, application logic, and database connectivity.',
      'Collaborated with developers to debug issues, test features, and improve application functionality.',
    ],
  },
]

export default function Experience() {
  return <section className="section-block section-tint" id="experience">
    <div className="section-shell">
      <div className="section-row experience-heading"><h2>Professional <span className="muted">experience.</span></h2></div>
      <div className="experience-list">
        {roles.map(role => <article className="experience-card resume-experience-card" key={role.title}>
          <div className="resume-role-heading">
            <div><h3>{role.title}</h3><p>Cosmofeed</p></div>
            <span className="resume-role-period">{role.period}</span>
          </div>
          <ul>{role.points.map(point => <li key={point}>{point}</li>)}</ul>
        </article>)}
      </div>
    </div>
  </section>
}
