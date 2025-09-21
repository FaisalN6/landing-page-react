export default function Skills() {
  const skills = [
    'JavaScript',
    'PHP',
    'React',
    'Vite',
    'CSS / SCSS',
    'Tailwind',
    'REST API',
    'Laravel',
    'Git',
  ]
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Keahlian</h2>
        <div className="tags">
          {skills.map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}


