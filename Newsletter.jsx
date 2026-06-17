import React, { useState } from 'react';
import './Newsletter.css';

function Newsletter({ showToast }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setMessage('🎉 Thank you for subscribing! Check your inbox for a welcome surprise.');
    if (showToast) {
      showToast('Successfully subscribed to the newsletter!');
    }
    setEmail('');

    setTimeout(() => {
      setMessage('');
    }, 4000);
  };

  return (
    <section className="cta-section" id="newsletter">
      <div className="container">
        <div className="cta-box">
          <h2>Stay in the Loop</h2>
          <p>
            Subscribe to our newsletter for exclusive deals, new restaurant
            launches, and foodie tips delivered to your inbox.
          </p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn">
              Subscribe
            </button>
          </form>
          {message && <p className="newsletter-msg">{message}</p>}
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
