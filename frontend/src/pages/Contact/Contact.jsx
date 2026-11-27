
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent('New Solar Enquiry - Website');
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n` +
      `Message: ${formData.message}`
    );

    window.location.href =
      `mailto:gvrsolar2013@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="contact-page">
      <section className="contact-banner">
        <div className="container">
          <span>GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have questions about solar energy? Our team is here to
            help you explore the right solution.
          </p>
        </div>
      </section>

      <section className="contact-section section-padding">
        <div className="container">
          <div className="contact-heading">
            <span>WE ARE HERE TO HELP</span>
            <h2>Let's Talk About Solar Energy</h2>
            <p>
              Reach out to GVR Solar Power for enquiries, product
              information and installation assistance.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-lg-5">
              <div className="contact-info">
                <h3>Contact Information</h3>
                <p className="contact-info-intro">
                  Connect with our team using the details below.
                </p>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-phone-alt"></i>
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <a href="tel:+919177127878">+91 91771 27878</a>
                    <a href="tel:+919381626842">+91 93816 26842</a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4>Email</h4>
                    <a href="mailto:gvrsolar2013@gmail.com">
                      gvrsolar2013@gmail.com
                    </a>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  <div>
                    <h4>Location</h4>
                    <p>Vijayawada, Andhra Pradesh, India</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <h4>Business Enquiries</h4>
                    <p>Contact us by phone or email.</p>
                  </div>
                </div>

                <a
                  href="https://wa.me/919177127878"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-whatsapp"
                >
                  <i className="fab fa-whatsapp"></i>
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="contact-form-card">
                <h3>Send Us an Enquiry</h3>
                <p>Fill in your details and our team can get in touch.</p>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="phone">Phone Number *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        pattern="[0-9+\-\s]{10,15}"
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="service">Service Interested In *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="Residential Solar">
                          Residential Solar
                        </option>
                        <option value="Commercial Solar">
                          Commercial Solar
                        </option>
                        <option value="Industrial Solar">
                          Industrial Solar
                        </option>
                        <option value="Solar Products">
                          Solar Products
                        </option>
                        <option value="Solar Subsidy">
                          Solar Subsidy Enquiry
                        </option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="message">Your Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements"
                      ></textarea>
                    </div>

                    <div className="col-12">
                      <button type="submit" className="contact-submit">
                        Send Enquiry
                        <i className="fas fa-paper-plane"></i>
                      </button>
                    </div>
                  </div>
                </form>

                <p className="contact-form-note">
                  This form opens your default email application with
                  the enquiry details. It does not directly store or
                  submit enquiries to a server yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-map-section">
        <div className="container">
          <div className="contact-heading">
            <span>FIND US</span>
            <h2>Our Location</h2>
            <p>GVR Solar Power Pvt Ltd, Vijayawada, Andhra Pradesh.</p>
          </div>

          <div className="contact-map">
            <iframe
              title="GVR Solar Power Vijayawada Location"
              src="https://www.google.com/maps?q=Vijayawada,Andhra%20Pradesh,India&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
