// src/components/Header.jsx
import React, { useState } from 'react'
import './Header.css'

const Header = ({ openWhatsApp, images }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Courses', href: '#programs' },
    { label: 'Branches', href: '#branches' },
    { label: 'Coaches', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            {images?.logo ? (
              <img 
                src={images.logo} 
                alt="Bhushan Chess Academy Logo" 
                className="logo-image"
              />
            ) : (
              <div className="logo-icon">♔</div>
            )}
            <div className="logo-text">
              <h1>Bhushan Chess Academy</h1>
              <p>Nashik</p>
            </div>
          </div>

          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <ul>
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} onClick={() => setIsMenuOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <a href="tel:+919876543210" className="phone-link">
              <span className="phone-icon">📞</span>
              +91 98765 43210
            </a>
            <button 
              className="btn btn-primary whatsapp-btn"
              onClick={openWhatsApp}
            >
              Join Now
            </button>
          </div>

          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header