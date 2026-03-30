import { useState } from 'react'
import { contactDetails } from '../data/data'

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  service: 'Wedding',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData(initialForm)
  }

  return (
    <section className="section page-top-space">
      <div className="container">
        <div className="section-head page-heading">
          <h1>Contact Us</h1>
        </div>

        <div className="contact-grid">
          <aside className="contact-info">
            <h2>Let's Create Something Beautiful</h2>
            <p>
              Tell us about your vision, date, and story. We will craft a tailored session
              designed around your style and atmosphere.
            </p>

            <div className="contact-list">
              {contactDetails.map((item) => (
                <div key={item.label} className="contact-row">
                  <div className="icon-box" aria-hidden="true">{item.icon}</div>
                  <div>
                    <p className="contact-label">{item.label}</p>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row two-col">
              <label>
                Full Name
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="form-row two-col">
              <label>
                Phone
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </label>
              <label>
                Service
                <select name="service" value={formData.service} onChange={handleChange}>
                  <option>Wedding</option>
                  <option>Portrait</option>
                  <option>Event</option>
                  <option>Landscape</option>
                  <option>Corporate</option>
                  <option>Other</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Message
                <textarea
                  name="message"
                  rows="6"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <button type="submit" className="btn btn-outline">Send Message →</button>

            {submitted && (
              <p className="success-msg">Thank you. Your message has been sent successfully.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
