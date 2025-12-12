// src/components/About.jsx
import React from 'react'
import './About.css'

const About = ({ images }) => {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">About Bhushan Chess Academy</h2>
            <p className="about-intro">
              Bhushan Chess Academy brings over a decade of competitive and coaching experience to Nashik. 
              Led by Bhushan Meena Dinkar Pawar — an International FIDE-rated player and multiple state & national champion — 
              our academy produces disciplined players ready for tournaments while making learning chess enjoyable.
            </p>
            
            <div className="coach-profile">
              <div className="coach-photo">
                {images?.mentor ? (
                  <img 
                    src={images.mentor} 
                    alt="Bhushan Meena Dinkar Pawar - Founder & Coach" 
                    className="mentor-image"
                  />
                ) : (
                  <div className="photo-placeholder">
                    <div className="coach-icon">👨‍🏫</div>
                  </div>
                )}
              </div>
              <div className="coach-info">
                <h3>Bhushan Meena Dinkar Pawar</h3>
                <p className="coach-title">Founder & CEO, International FIDE-rated Player</p>
                <ul className="achievements">
                  <li>🎖️ 5× State Champion</li>
                  <li>🏆 5× National Champion</li>
                  <li>👑 Intercollegiate Winner</li>
                  <li>⏳ 10+ years coaching experience</li>
                  <li>🌟 Produced 25+ Maharashtra State Champions</li>
                  <li>⭐ Produced 10+ National Champions</li>
                </ul>
                <div className="coach-cta">
                  <a 
                    href="https://wa.me/917841924841?text=Hello%20Bhushan%20Sir%2C%20I'm%20interested%20in%20chess%20coaching"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Direct Message Coach
                  </a>
                </div>
              </div>
            </div>
            
            <div className="teaching-philosophy">
              <h4>Teaching Philosophy</h4>
              <p>
                We focus on building strong fundamentals, tactical awareness, strategic thinking, 
                and tournament preparation. Our personalized approach ensures each student reaches 
                their maximum potential while developing a lifelong love for chess.
              </p>
            </div>

            {/* Chess Board Visual */}
            <div className="chess-demo">
              <h4>Learn Chess Fundamentals</h4>
              <div className="chess-board-demo">
                <div className="demo-board">
                  <div className="demo-piece">♔</div>
                  <div className="demo-piece">♕</div>
                  <div className="demo-piece">♖</div>
                  <div className="demo-piece">♗</div>
                  <div className="demo-piece">♘</div>
                  <div className="demo-piece">♙</div>
                </div>
                <div className="demo-text">
                  <p>We teach all aspects of chess:</p>
                  <ul>
                    <li>✓ Basic rules and piece movements</li>
                    <li>✓ Opening strategies</li>
                    <li>✓ Middle game tactics</li>
                    <li>✓ Endgame techniques</li>
                    <li>✓ Tournament preparation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About