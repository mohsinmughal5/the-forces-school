import Hero from '../components/Hero'
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div>
      <Hero 
        title="Contact Us"
        subtitle="Get in touch with The Forces School"
        showButton={false}
      />
      
      <section className="py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <h3 className="fw-bold text-primary mb-4">Send us a Message</h3>
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      className="form-control" 
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input 
                    type="tel" 
                    className="form-control" 
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea 
                    className="form-control" 
                    id="message" 
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary px-4">Send Message</button>
              </form>
            </div>
            
            <div className="col-md-4">
              <h3 className="fw-bold text-primary mb-4">Contact Information</h3>
              <div className="mb-4">
                <h5>📍 Address</h5>
                <p className="text-muted">
                  123 Education Street<br />
                  Learning City, LC 12345<br />
                  Country
                </p>
              </div>
              <div className="mb-4">
                <h5>📞 Phone</h5>
                <p className="text-muted">+1 (234) 567-8900</p>
              </div>
              <div className="mb-4">
                <h5>✉️ Email</h5>
                <p className="text-muted">info@theforcesschool.edu</p>
              </div>
              <div className="mb-4">
                <h5>🕒 Office Hours</h5>
                <p className="text-muted">
                  Monday - Friday: 8:00 AM - 4:00 PM<br />
                  Saturday: 9:00 AM - 1:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact