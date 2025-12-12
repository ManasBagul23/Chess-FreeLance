// src/App.jsx
import React from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Programs from './components/Programs'
import Branches from './components/Branches'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Import images
import Logo from './assets/logo.jpg'
import MentorPhoto from './assets/Mentor.jpg'

function App() {
  const images = {
    logo: Logo,
    mentor: MentorPhoto
  }

  // WhatsApp contact function
  const openWhatsApp = () => {
    const phoneNumber = "+917841924841"
    const message = "Hello! I'm interested in joining Bhushan Chess Academy. Can you provide more information?"
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <div className="App">
      <Header openWhatsApp={openWhatsApp} images={images} />
      <Hero openWhatsApp={openWhatsApp} images={images} />
      <Features />
      <Programs openWhatsApp={openWhatsApp} />
      <Branches />
      <About images={images} />
      <Testimonials />
      <Contact openWhatsApp={openWhatsApp} />
      <Footer images={images} />
      
      {/* WhatsApp Float Button */}
      <button 
        className="whatsapp-float"
        onClick={openWhatsApp}
        aria-label="Contact on WhatsApp"
      >
        💬
      </button>
    </div>
  )
}

export default App