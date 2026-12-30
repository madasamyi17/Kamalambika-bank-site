import { Button } from '@mui/material'
import SiteFooter from '../components/layout/SiteFooter.jsx'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import ServiceCard from '../components/ui/ServiceCard.jsx'

const services = [
  {
    title: 'Savings and deposits',
    description: 'Find information about the bank’s deposit services and how to make an enquiry.',
  },
  {
    title: 'Loans',
    description: 'Contact the bank to learn about available loan services and application details.',
  },
  {
    title: 'Customer enquiries',
    description: 'Get in touch with the branch for help with banking services and general enquiries.',
  },
]

function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner page-container">
            <div className="hero-copy">
              <p className="eyebrow">Sri Kamalambika Cooperative Urban Bank Ltd.</p>
              <h1>Local banking for Tiruvarur.</h1>
              <p className="hero-description">
                Find clear information about our bank, services and how to reach us.
              </p>
              <div className="hero-actions">
                <Button component="a" href="#services" variant="contained" color="primary">
                  View services
                </Button>
                <Button component="a" href="#about" variant="outlined" color="primary">
                  About the bank
                </Button>
              </div>
            </div>
            <aside className="bank-summary" aria-label="Bank details">
              <h2>Bank details</h2>
              <dl>
                <div>
                  <dt>Bank</dt>
                  <dd>Sri Kamalambika Cooperative Urban Bank Ltd.</dd>
                </div>
                <div>
                  <dt>Bank number</dt>
                  <dd>378</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Tiruvarur, Tamil Nadu</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="about-section page-container" id="about">
          <div className="section-label">About the bank</div>
          <div className="section-body">
            <h2>A cooperative urban bank in Tiruvarur.</h2>
            <p>
              This website is a simple starting point for information about Sri
              Kamalambika Cooperative Urban Bank Limited. More details can be added
              here as the bank’s approved content is gathered.
            </p>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="page-container">
            <div className="section-heading">
              <div className="section-label">Banking services</div>
              <h2>How can we help?</h2>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section page-container">
          <div>
            <h2>Visit our branch</h2>
            <p>Tiruvarur, Tamil Nadu · Bank No. 378</p>
          </div>
          <Button component="a" href="#contact" variant="contained" color="primary">
            Branch information
          </Button>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

export default HomePage
