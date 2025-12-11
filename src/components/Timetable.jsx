// src/components/Timetable.jsx
import React from 'react'
import './Timetable.css'

const Timetable = ({ openWhatsApp }) => {
  const timeSlots = [
    { time: '5:00 PM - 6:30 PM', days: 'Mon-Fri', batch: 'Regular Batch', branch: 'All Branches' },
    { time: '6:30 PM - 8:00 PM', days: 'Mon-Fri', batch: 'Regular Batch', branch: 'Main Branches' },
    { time: '10:00 AM - 12:00 PM', days: 'Sat-Sun', batch: 'Weekend Batch', branch: 'All Branches' },
    { time: '4:00 PM - 6:00 PM', days: 'Sat-Sun', batch: 'Weekend Batch', branch: 'Main Branches' },
    { time: 'Flexible', days: 'Any Day', batch: 'Online Coaching', branch: 'Online' },
    { time: 'Custom', days: 'As Scheduled', batch: 'Personal Coaching', branch: 'All Branches' }
  ]

  const branches = [
    'Gangapur Road',
    'City Center Mall',
    'Kamtwade',
    'Indira Nagar',
    'Satpur Colony',
    'Ashok Nagar'
  ]

  return (
    <section className="section timetable" id="timetable">
      <div className="container">
        <h2 className="section-title">Class Timetable & Batches</h2>
        
        <div className="timetable-cta">
          <p>For detailed branch-wise timetable and availability, please contact us directly:</p>
          <button 
            className="btn btn-primary"
            onClick={openWhatsApp}
          >
            📅 Get Current Timetable on WhatsApp
          </button>
        </div>

        <div className="timetable-content">
          <div className="time-slots">
            <h3>Available Time Slots</h3>
            <div className="slots-grid">
              {timeSlots.map((slot, index) => (
                <div className="slot-card" key={index}>
                  <div className="slot-time">{slot.time}</div>
                  <div className="slot-days">{slot.days}</div>
                  <div className="slot-batch">{slot.batch}</div>
                  <div className="slot-branch">{slot.branch}</div>
                  <button 
                    className="btn btn-secondary slot-book-btn"
                    onClick={openWhatsApp}
                  >
                    Book This Slot
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="branch-timetable">
            <h3>Branches with Classes</h3>
            <div className="branches-list">
              {branches.map((branch, index) => (
                <div className="branch-schedule" key={index}>
                  <h4>{branch}</h4>
                  <p>🕒 Regular: Mon-Fri 5:00 PM - 8:00 PM</p>
                  <p>🕒 Weekend: Sat-Sun 10:00 AM - 6:00 PM</p>
                  <button 
                    className="btn btn-secondary branch-check-btn"
                    onClick={() => {
                      const message = `Hello! I'm interested in classes at ${branch} branch. Can you share the timetable?`
                      const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
                      window.open(whatsappUrl, '_blank')
                    }}
                  >
                    Check Availability
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="timetable-note">
          <h4>Note:</h4>
          <ul>
            <li>• Free trial class available at all branches</li>
            <li>• Batch sizes limited to ensure individual attention</li>
            <li>• Weekend batches have special tournament training sessions</li>
            <li>• Online classes available via Zoom/Google Meet</li>
            <li>• Personal coaching timings flexible based on coach availability</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Timetable