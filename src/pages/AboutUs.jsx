import React from 'react';
import './AboutUs.css';
import WelcomeNavbar from '../components/WelcomeNavbar';

export default function AboutUs() {
  return (
    <div className="about-page-container">
        <WelcomeNavbar />
        <div className="about-container">
        <section className="hero">
            <h1>About ShopeZ</h1>
            <p>Empowering Your Online Shopping Journey</p>
        </section>

        <section className="our-story">
            <h2>Our Story</h2>
            <p>
            ShopeZ began with a vision to simplify the shopping experience for everyone. 
            Our goal is to bring affordable and high-quality products to your doorstep with speed and trust.
            </p>
        </section>

        <section className="mission-vision">
            <h2>Mission & Vision</h2>
            <p><strong>Mission:</strong> To deliver happiness with every order.</p>
            <p><strong>Vision:</strong> To be India’s most loved and reliable e-commerce brand.</p>
        </section>

        <section className="core-values">
            <h2>Our Values</h2>
            <ul>
            <li>🔒 Secure & Trusted Payments</li>
            <li>🚚 Fast & Reliable Delivery</li>
            <li>🎯 Customer-First Mindset</li>
            <li>📞 24/7 Support</li>
            </ul>
        </section>

        <section className="call-to-action">
            <p>Want to explore our products?</p>
            <a href="/customer_page" className="cta-button">Start Shopping</a>
        </section>
        </div>
    </div>
  );
}
