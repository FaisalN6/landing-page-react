export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {year} Ahmad Rifai</span>
        <span className="muted">Dibangun dengan React + Vite</span>
      </div>
    </footer>
  )
}


