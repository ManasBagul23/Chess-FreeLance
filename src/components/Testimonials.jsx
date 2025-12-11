// src/components/Testimonials.jsx
import React, { useState } from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const testimonials = [
    {
      name: 'Rohit Sharma',
      age: 12,
      branch: 'Gangapur Road',
      achievement: 'Maharashtra State Champion 2023',
      quote: 'Bhushan sir transformed my game completely. From basics to advanced strategies, his guidance helped me win the state championship!',
      rating: 5
    },
    {
      name: 'Priya Patel',
      age: 15,
      branch: 'City Center',
      achievement: 'National Finalist 2023',
      quote: 'The academy environment and systematic training gave me confidence to compete at national level tournaments.',
      rating: 5
    },
    {
      name: 'Amit Verma',
      age: 35,
      branch: 'Online Student',
      achievement: 'Corporate Chess Champion',
      quote: 'As an adult learner, I appreciated the flexible timing and personalized approach. Improved my rating by 300 points in 6 months!',
      rating: 5
    },
    {
      name: 'Neha Gupta',
      parent: 'Parent of Arjun (8)',
      branch: 'Indira Nagar',
      achievement: 'District Champion',
      quote: 'My son looks forward to every class. The coaches are patient and make learning fun while being professional.',
      rating: 5
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <h2 className="section-title">Student Success Stories</h2>
        <div className="testimonial-slider">
          <button className="slider-btn prev" onClick={prevSlide}>‹</button>
          
          <div className="testimonial-content">
            <div 
              className="testimonial-slides"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div className="testimonial-slide" key={index}>
                  <div className="testimonial-card">
                    <div className="testimonial-avatar">
                      <div className="avatar-placeholder">
                        {testimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div className="testimonial-rating">
                      {'★'.repeat(testimonial.rating)}
                    </div>
                    <p className="testimonial-quote">"{testimonial.quote}"</p>
                    <div className="testimonial-author">
                      <div className="author-info">
                        <h4>{testimonial.name}</h4>
                        <p className="author-details">
                          {testimonial.age ? `Age: ${testimonial.age}` : testimonial.parent} • 
                          Branch: {testimonial.branch}
                        </p>
                        <p className="author-achievement">
                          🏆 {testimonial.achievement}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button className="slider-btn next" onClick={nextSlide}>›</button>
        </div>
        
        <div className="slider-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials