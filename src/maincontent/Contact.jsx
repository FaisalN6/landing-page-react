export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container two-col contact">
        <div>
          <h2>Kontak</h2>
          <p>
            Punya proyek atau ingin berdiskusi? Saya terbuka untuk kolaborasi dan peluang kerja.
          </p>
          <div className="cta-group">
            <a className="btn primary" href="mailto:omidoy620@gmail.com">Email Saya</a>
            <a className="btn" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="contact-card">
          <div className="card-body">
            <h3>Info Singkat</h3>
            <ul className="list">
              <li>Lokasi: Indonesia</li>
              <li>Fokus: Frontend Development</li>
              <li>Freelance: Tersedia</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}


