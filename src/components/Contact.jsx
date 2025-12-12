// src/components/Contact.jsx
import React from 'react'
import './Contact.css'

const Contact = ({ openWhatsApp }) => {
  const branches = [
    {
      name: 'Gangapur Road',
      address: 'Rushiraj Horizon A, Beside T Tithe Me Cafe, Near Prasad Mangal Karyalay, Shantiniketan Chowk, Gangapur Road, Nashik',
      phone: '+91 78419 24841',
      mapUrl: 'https://maps.google.com/?q=20.017635,73.761826'
    },
    {
      name: 'Indira Nagar',
      address: 'Aatrey Capital, 3rd Floor, Auram Classes, Indira Nagar, Nashik',
      phone: '+91 78419 24841',
      mapUrl: 'https://www.google.com/maps/place/19%C2%B059%2736.7%22N+73%C2%B042%2737.0%22E/@19.9933197,73.7080982,17z/data=!4m4!3m3!8m2!3d19.993534!4d73.7102815?entry=ttu'
    },
    {
      name: 'City Center Mall Area',
      address: '3rd Floor, City Center Mall, College Road, Nashik',
      phone: '+91 78419 24841',
      mapUrl: 'https://maps.google.com/?q=City+Center+Mall+College+Road+Nashik'
    }
  ]

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <h2 className="section-title">Contact Us</h2>
        
        <div className="contact-direct">
          <div className="direct-contact-card">
            <div className="direct-icon">💬</div>
            <h3>Direct WhatsApp Enquiry</h3>
            <p>Get instant response for admissions, fees, batches, and any queries</p>
            <button 
              className="btn btn-primary whatsapp-direct-btn"
              onClick={openWhatsApp}
            >
              Chat Now on WhatsApp
            </button>
            <p className="response-time">Typically replies within 15 minutes</p>
          </div>
        </div>

        <div className="contact-info-grid">
          <div className="contact-methods">
            <h3>Contact Methods</h3>
            <div className="method-cards">
              <div className="method-card">
                <div className="method-icon">📞</div>
                <h4>Phone Call</h4>
                <p>Speak directly with our admission team</p>
                <a href="tel:+917841924841" className="method-link">
                  Call Now: +91 78419 24841
                </a>
              </div>
              
              <div className="method-card">
                <div className="method-icon">📧</div>
                <h4>Email</h4>
                <p>For detailed inquiries and documents</p>
                <a href="mailto:info@bhushanchessacademy.com" className="method-link">
                  info@bhushanchessacademy.com
                </a>
              </div>
              
              <div className="method-card">
                <div className="method-icon">📍</div>
                <h4>Visit Us</h4>
                <p>Walk-in for demo class or consultation</p>
                <a 
                  href={branches[0].mapUrl} // Using Gangapur Road as main location
                  target="_blank"
                  rel="noopener noreferrer"
                  className="method-link"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
          
          <div className="branches-info">
            <h3>Main Branches</h3>
            <div className="branches-list">
              {branches.map((branch, index) => (
                <div className="branch-contact-card" key={index}>
                  <h4>{branch.name}</h4>
                  <p className="branch-address">{branch.address}</p>
                  <div className="branch-contact-actions">
                    <a href={`tel:${branch.phone}`} className="branch-phone">
                      📞 {branch.phone}
                    </a>
                    <a 
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="branch-directions"
                    >
                      📍 Get Directions
                    </a>
                    <button 
                      onClick={() => {
                        const message = `Hello! I'm interested in Bhushan Chess Academy ${branch.name} branch. Can you provide details?`
                        const whatsappUrl = `https://wa.me/${branch.phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`
                        window.open(whatsappUrl, '_blank')
                      }}
                      className="branch-whatsapp"
                    >
                      💬 Message on WhatsApp
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact