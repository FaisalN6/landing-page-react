export default function Hero() {
  return (
    <section id="home" className="section hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="eyebrow">Portofolio • Teknik Informatika</p>
          <h1 className="title">Faisal Nurhadi</h1>
          <p className="subtitle">
            Frontend Developer yang fokus pada pengalaman pengguna, aksesibilitas, dan performa.
            Membangun antarmuka modern dengan React, Tailwind/SCSS, dan ekosistem web terkini.
          </p>
          <div className="cta-group">
            <a className="btn primary" href="#projects">Lihat Proyek</a>
            <a className="btn" href="mailto:omidoy620@gmail.com">Hubungi Saya</a>
          </div>
        </div>
        <div className="hero-media" aria-hidden>
          <div className="avatar" />
          <div className="badge">Available for work</div>
        </div>
      </div>
    </section>
  )
}


