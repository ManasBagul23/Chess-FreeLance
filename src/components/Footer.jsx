// src/components/Footer.jsx
import React from 'react'
import './Footer.css'

const Footer = ({ images }) => {
  const branches = [
    'Gangapur Road',
    'City Center Mall',
    'Kamtwade',
    'Indira Nagar',
    'Satpur Colony',
    'Ashok Nagar'
  ]

  // Instagram SVG Logo - Official gradient design
  const InstagramLogo = () => (
    <svg 
      className="instagram-logo" 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="instagram-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#833AB4" />
          <stop offset="50%" stopColor="#E1306C" />
          <stop offset="100%" stopColor="#FCAF45" />
        </linearGradient>
      </defs>
      <rect 
        x="2" 
        y="2" 
        width="20" 
        height="20" 
        rx="6" 
        stroke="url(#instagram-gradient)" 
        strokeWidth="2"
        fill="none"
      />
      <circle 
        cx="12" 
        cy="12" 
        r="4.5" 
        stroke="url(#instagram-gradient)" 
        strokeWidth="2"
        fill="none"
      />
      <circle 
        cx="17.5" 
        cy="6.5" 
        r="1.5" 
        fill="url(#instagram-gradient)"
      />
    </svg>
  )

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              {images?.logo ? (
                <img 
                  src={images.logo} 
                  alt="Bhushan Chess Academy Logo" 
                  className="footer-logo-image"
                />
              ) : (
                <div className="logo-icon">♔</div>
              )}
              <div className="logo-text">
                <h3>Bhushan Chess Academy</h3>
                <p>Nashik, Maharashtra</p>
              </div>
            </div>
            <p className="footer-description">
              Professional chess coaching for all ages and skill levels. 
              Join Nashik's premier chess academy led by International FIDE-rated player Bhushan Meena Dinkar Pawar.
            </p>
            <div className="footer-social">
              <a 
                href="https://www.instagram.com/bhushanchessacademy/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram-link"
                aria-label="Follow us on Instagram"
              >
                <InstagramLogo />
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Coach</a></li>
              <li><a href="#programs">Courses</a></li>
              <li><a href="#branches">Branches</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Our Branches</h4>
            <ul className="branch-list">
              {branches.slice(0, 6).map((branch, index) => (
                <li key={index}>{branch}</li>
              ))}
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <div className="contact-details">
              <p>📞 +91 78419 24841</p>
              <p>✉️ info@bhushanchessacademy.com</p>
              <p>📍 Head Office: Satpur Colony, Nashik</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Bhushan Chess Academy, Nashik. All rights reserved.</p>
          <p>Designed with ♟️ for chess enthusiasts</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer