// src/components/Features.jsx
import React from 'react'
import './Features.css'

const Features = () => {
  const features = [
    {
      icon: '👑',
      title: 'Expert Coach',
      description: 'Learn from 5× State & National Champion Bhushan Meena Dinkar Pawar, FIDE-rated player with 10+ years coaching experience'
    },
    {
      icon: '🏆',
      title: 'Proven Results',
      description: '25+ State Champions and 10+ National Champions produced from our academy'
    },
    {
      icon: '🎯',
      title: 'Personalized Training',
      description: 'Customized coaching plans based on individual skill level and goals'
    },
    {
      icon: '🕒',
      title: 'Flexible Batches',
      description: 'Regular, Weekend, Online, Personal & Group coaching options available'
    }
  ]

  return (
    <section className="section features">
      <div className="container">
        <h2 className="section-title">Why Choose Bhushan Chess Academy</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features