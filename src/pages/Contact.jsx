import React from 'react';

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <div className="page">
      <h1>Let's Plan Your Next Adventure ✈️</h1>
      
      <img 
        src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg" 
        alt="Contact" 
        className="page-img" 
      />

      <div className="contact-box">
        {/* Left Side: Office Info */}
        <div className="contact-info">
          <h3>Our Office</h3>
          <p>📍 TravelEase Office</p>
          <p>🏢 Bandra West, Mumbai</p>
          <p>🇮🇳 Maharashtra 400050</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ support@travelease.com</p>
          <p>🕒 Mon - Sat : 9 AM - 7 PM</p>
        </div>

        {/* Right Side: Interactive Form */}
        <form onSubmit={handleSubmit} className="contact-form">
          <h3>Send a Message</h3>
          <div className="input-group">
            <label>Name</label>
            <input type="text" placeholder="Enter your name" required />
          </div>
          
          <div className="input-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="input-group">
            <label>Message</label>
            <textarea placeholder="Your message..." rows="4" required></textarea>
          </div>

          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </div>
  );
}