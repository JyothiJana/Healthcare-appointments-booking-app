import React, { useState } from 'react'
import './index.css'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // You can send formData to backend here

    setSuccessMessage('Message sent successfully!')
    
    // Clear the form fields
    setFormData({
      name: '',
      email: '',
      message: ''
    })

    // Hide success message after 3 seconds
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  return (
    <div className="contact-page">
      <h1 className="contact-title">Get in Touch</h1>
      <p className="contact-subtitle">Have questions or need help? Fill out the form below and we’ll get back to you shortly.</p>
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send Message</button>
        {successMessage && <p className="success-message">{successMessage}</p>}
      </form>
    </div>
  )
}

export default ContactPage
