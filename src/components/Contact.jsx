import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useFadeIn } from '../hooks/useFadeIn';
import './Contact.css';

const Contact = () => {
  const [ref, isVisible] = useFadeIn(0.2);

  return (
    <section id="contact" className="contact-section">
      <div className="container" ref={ref}>
        <div className={`fade-in ${isVisible ? 'visible' : ''}`}>
          <div className="contact-header">
            <h2 className="section-title heading-glow">Let's Build Something Great</h2>
            <p className="contact-subtitle">Share your project idea and we'll get back to you within 24 hours.</p>
            <div className="separator"></div>
          </div>

          <div className="contact-content">
            {/* Form */}
            <div className="contact-form-container glass-card">
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" placeholder="Your Name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input type="tel" id="phone" placeholder="Your Number" required />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service Interested In</label>
                  <select id="service" required>
                    <option value="" disabled selected>Select a Service</option>
                    <option value="Cinematic Shoot">Cinematic Shoot</option>
                    <option value="Meta Ads">Meta Ads</option>
                    <option value="Video Editing">Video Editing</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Full Package">Full Package</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" rows="4" placeholder="Tell us about your project..." required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message <Send size={18} className="ml-2" />
                </button>
              </form>
            </div>

            {/* Direct Contact Info */}
            <div className="contact-info">
              <div className="info-card glass-card">
                <Mail className="info-icon" />
                <div>
                  <h3>Email Us</h3>
                  <p>hello@kaam25hai.agency</p>
                </div>
              </div>

              <div className="info-card glass-card whatsapp-card">
                <Phone className="info-icon" />
                <div>
                  <h3>WhatsApp</h3>
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="whatsapp-link">
                    Chat with us
                  </a>
                </div>
              </div>

              <div className="info-card glass-card">
                <MapPin className="info-icon" />
                <div>
                  <h3>Location</h3>
                  <p>India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Kaam25hai. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
