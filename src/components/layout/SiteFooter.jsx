function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main page-container">
        <div className="footer-brand">
          <a className="brand brand-light" href="#home">
            <span className="brand-copy">
              <strong>Sri Kamalambika</strong>
              <span>Cooperative Urban Bank Ltd.</span>
            </span>
          </a>
          <p>Bank No. 378 · Tiruvarur, Tamil Nadu</p>
        </div>
        <div className="footer-details">
          <strong>Branch location</strong>
          <p>Tiruvarur, Tamil Nadu</p>
        </div>
      </div>
      <div className="footer-bottom page-container">
        <span>© {new Date().getFullYear()} Sri Kamalambika Cooperative Urban Bank Limited.</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  )
}

export default SiteFooter
