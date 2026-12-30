import { useState } from 'react'
import { Button, IconButton } from '@mui/material'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About the bank', href: '#about' },
  { label: 'Services', href: '#services' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sri Kamalambika Bank home">
          <span className="brand-copy">
            <strong>Sri Kamalambika</strong>
            <span>Cooperative Urban Bank Ltd.</span>
          </span>
        </a>

        <IconButton
          className="menu-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </IconButton>

        <nav
          className={`primary-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <Button
            component="a"
            className="header-cta"
            href="#contact"
            variant="contained"
            color="primary"
            onClick={closeMenu}
          >
            Contact
          </Button>
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
