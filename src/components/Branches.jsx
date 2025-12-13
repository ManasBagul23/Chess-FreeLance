// src/components/Branches.jsx
import React, { useState } from 'react'
import './Branches.css'

const Branches = () => {
  const [selectedBranch, setSelectedBranch] = useState(0)
  
  const branches = [
    {
      name: 'Gangapur Road',
      address: 'Rushiraj Horizon A, Beside T Tithe Me Cafe, Near Prasad Mangal Karyalay, Shantiniketan Chowk, Gangapur Road, Nashik',
      contact: '+91 78419 24841',
      timings: 'Mon-Fri: 4-7 PM, Sat-Sun: 10 AM-6 PM',
      mapUrl: 'https://maps.google.com/?q=20.017635,73.761826'
    },
    {
      name: 'Indira Nagar',
      address: 'Aatrey Capital, 3rd Floor, Auram Classes, Indira Nagar, Nashik',
      contact: '+91 78419 24841',
      timings: 'Mon-Fri: 4-7 PM, Sat-Sun: 9 AM-5 PM',
      mapUrl: 'https://www.google.com/maps/place/19%C2%B059%2736.7%22N+73%C2%B042%2737.0%22E/@19.9933197,73.7080982,17z/data=!4m4!3m3!8m2!3d19.993534!4d73.7102815?entry=ttu'
    },
    {
      name: 'City Center Mall Area',
      address: '3rd Floor, City Center Mall, College Road, Nashik',
      contact: '+91 78419 24841',
      timings: 'Mon-Fri: 4-7 PM, Sat-Sun: 9 AM-5 PM',
      mapUrl: `https://maps.google.com/?q=${encodeURIComponent('3rd Floor, City Center Mall, College Road, Nashik')}`
    },
    {
      name: 'Kamtwade',
      address: 'V. M. Fitness Unisex Gym 1st Floor, Above Little star play school, near Dhanvantari Medical college, kamatwade, nashik.',
      contact: '+91 78419 24841',
      timings: 'Mon-Fri: 5:30-8 PM, Sat-Sun: 10 AM-6 PM',
      mapUrl: `https://maps.google.com/?q=${encodeURIComponent('Kamtwade, Nashik')}`
    },
    {
      name: 'Ashok Nagar',
      address: 'SBI Bank behind Ramshev mahadev mandir,Ashok Nagar,Satpur,Nashik',
      contact: '+91 78419 24841',
      timings: 'Mon-Fri: 5-8 PM, Sat-Sun: 10 AM-6 PM',
      mapUrl: `https://maps.google.com/?q=${encodeURIComponent('Near Satpur Bus Stand, Ashok Nagar, Nashik')}`
    }
  ]

  return (
    <section className="section branches" id="branches">
      <div className="container">
        <h2 className="section-title">Our Branches in Nashik</h2>
        <div className="branches-content">
          <div className="branches-list">
            {branches.map((branch, index) => (
              <div 
                className={`branch-card ${selectedBranch === index ? 'active' : ''}`}
                key={index}
                onClick={() => setSelectedBranch(index)}
              >
                <h4>{branch.name}</h4>
                <p className="branch-address">{branch.address}</p>
                <p className="branch-contact">📞 {branch.contact}</p>
              </div>
            ))}
          </div>
          <div className="branch-details">
            <div className="branch-map">
              <div className="map-placeholder">
                <div className="map-icon">📍</div>
                <p>Google Maps location for {branches[selectedBranch].name}</p>
              </div>
            </div>
            <div className="branch-info">
              <h3>{branches[selectedBranch].name} Branch</h3>
              <div className="info-grid">
                <div className="info-item">
                  <div className="info-label">Address</div>
                  <div className="info-value">{branches[selectedBranch].address}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Contact</div>
                  <div className="info-value">{branches[selectedBranch].contact}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Timings</div>
                  <div className="info-value">{branches[selectedBranch].timings}</div>
                </div>
                <div className="info-item">
                  <div className="info-label">Batches Available</div>
                  <div className="info-value">
                    Regular, Weekend, Personal Coaching
                  </div>
                </div>
              </div>
              {/* Fixed: Now using the mapUrl property */}
              <a 
                href={branches[selectedBranch].mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Branches