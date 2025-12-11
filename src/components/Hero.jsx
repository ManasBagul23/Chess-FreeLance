// src/components/Hero.jsx
import React from 'react'
import './Hero.css'

const Hero = ({ openWhatsApp }) => {
  return (
    <section className="hero" id="home">
      <div className="chess-board-bg"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Master Chess with Nashik's Leading Coach</h1>
            <p className="hero-subtitle">
              Bhushan Chess Academy — Professional coaching for beginners to champions.
            </p>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">25+</div>
                <div className="stat-label">State Champions</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10+</div>
                <div className="stat-label">National Champions</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Students Trained</div>
              </div>
            </div>
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={openWhatsApp}
              >
                Join Now on WhatsApp
              </button>
              <a href="#programs" className="btn btn-secondary">
                View Courses
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="chess-visual">
              <div className="chess-board">
                {Array(64).fill().map((_, i) => (
                  <div 
                    key={i} 
                    className={`chess-square ${(Math.floor(i / 8) + i) % 2 === 0 ? 'light' : 'dark'}`}
                  />
                ))}
              </div>
              <div className="chess-piece-main">♔</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero