import React from 'react';
import './ContactUs.css';
import WelcomeNavbar from '../components/WelcomeNavbar';
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from 'react-icons/fa';

export default function ContactUs() {
  return (
    <div className="contact-page-container">
        <WelcomeNavbar />
        <div className="contact-wrapper">
        <div className="contact-card">
            <div className="form-section">
            <h2>
                Get in <span className="highlight">Touch</span>
            </h2>
            <p className="form-subtext">
                Need help with an order or have a question about our products? Reach out to us!
            </p>

            <form className="form-fields">
                <input type="text" placeholder="Name *" required />
                <input type="email" placeholder="Email" required />
                <input type="tel" placeholder="Phone number *" required />
                <select>
                <option>How did you find us?</option>
                <option>Google</option>
                <option>Social Media</option>
                <option>Friend</option>
                <option>Other</option>
                </select>
                <button type="submit">SEND</button>
            </form>

            <div className="contact-icons">
                <div><FaPhoneAlt /> <span>+91 98765 43210</span></div>
                <div><FaEnvelope /> <span>support@shopez.in</span></div>
                <div><FaMapMarkerAlt /> <span>123 Market Street, Bangalore, IN</span></div>
            </div>
            </div>

            <div className="map-section">
            <iframe
                title="Company Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.086167553681!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670f23a7c75%3A0x6a4892f6a4a2f697!2sBangalore%20City%20Center!5e0!3m2!1sen!2sin!4v1622712123456!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            </div>
        </div>
        </div>
    </div>
  );
}
