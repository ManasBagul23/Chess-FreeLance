// src/components/Programs.jsx
import React from 'react'
import './Programs.css'

const Programs = ({ openWhatsApp }) => {
  const programs = [
    {
      title: 'Regular Batch',
      schedule: 'Monday to Friday',
      timings: ['5:00 PM - 6:30 PM', '6:30 PM - 8:00 PM'],
      features: ['Daily 1.5 hours sessions', 'Tournament preparation', 'Weekly assessments']
    },
    {
      title: 'Weekend Batch',
      schedule: 'Saturday & Sunday',
      timings: ['10:00 AM - 12:00 PM', '4:00 PM - 6:00 PM'],
      features: ['Intensive weekend sessions', 'Game analysis', 'Special workshops']
    },
    {
      title: 'Online Coaching',
      schedule: 'Flexible Timings',
      timings: ['As per convenience'],
      features: ['1:1 or Group sessions', 'Digital board access', 'Recorded sessions']
    },
    {
      title: 'Personal Coaching',
      schedule: 'Custom Schedule',
      timings: ['Personalized timing'],
      features: ['One-on-one attention', 'Tailored curriculum', 'Dedicated coach']
    },
    {
      title: 'Group Coaching',
      schedule: 'Small Groups',
      timings: ['Various slots'],
      features: ['Peer learning', 'Team tournaments', 'Affordable pricing']
    }
  ]

  return (
    <section className="section programs" id="programs">
      <div className="container">
        <h2 className="section-title">Courses & Batches</h2>
        <div className="programs-grid">
          {programs.map((program, index) => (
            <div className="program-card" key={index}>
              <div className="program-header">
                <h3>{program.title}</h3>
                <div className="program-schedule">{program.schedule}</div>
              </div>
              
              <div className="program-timings">
                {program.timings.map((time, idx) => (
                  <div className="timing-item" key={idx}>
                    <div className="timing-icon">🕒</div>
                    <div className="timing-text">{time}</div>
                  </div>
                ))}
              </div>
              
              <ul className="program-features">
                {program.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="feature-check">✓✓</span> {feature}
                  </li>
                ))}
              </ul>
              
              <div className="program-button-container">
                <button 
                  className="btn btn-primary program-btn"
                  onClick={openWhatsApp}
                >
                  Enroll on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Programs