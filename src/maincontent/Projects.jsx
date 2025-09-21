export default function Projects() {
  const projects = [
    {
      title: 'Dashboard Akademik',
      desc: 'Dashboard ringkas untuk memantau nilai, jadwal, dan progress kuliah.',
      tech: ['React', 'Vite', 'Chart.js'],
      link: '#',
    },
    {
      title: 'Landing Page UMKM',
      desc: 'Situs sederhana dan cepat untuk menampilkan produk dan kontak.',
      tech: ['React', 'SCSS'],
      link: '#',
    },
  ]
  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>Proyek Terpilih</h2>
        <div className="grid">
          {projects.map((p) => (
            <article className="card project" key={p.title}>
              <div className="card-body">
                <h3>{p.title}</h3>
                <p className="muted">{p.desc}</p>
                <div className="tags small">
                  {p.tech.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="card-footer">
                <a href={p.link} className="btn small" aria-label={`Lihat ${p.title}`}>Detail</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


