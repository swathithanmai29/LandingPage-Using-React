import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    initials: 'AP',
    name: 'Ananya Patel',
    role: 'Food Blogger, Mumbai',
    text: 'FeastBook completely changed how I discover restaurants. The pre-order feature is a game-changer — my food is always ready when I arrive!',
  },
  {
    initials: 'RK',
    name: 'Rajesh Kumar',
    role: 'Owner, Spice Garden',
    text: 'As a restaurant owner, FeastBook has increased our bookings by 40%. The dashboard analytics are incredibly insightful and easy to use.',
  },
  {
    initials: 'SM',
    name: 'Sarah Mitchell',
    role: 'Regular Diner, Bangalore',
    text: "The rewards program is fantastic. I've saved so much on dining out and discovered amazing hidden gems I never knew existed in my city.",
  },
  {
    initials: 'DV',
    name: 'David Varma',
    role: 'Software Engineer, Hyderabad',
    text: 'Booking a table for a family gathering used to be stressful. With FeastBook, it takes less than a minute. Absolutely love the experience!',
  },
];

function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  const stopAutoPlay = () => {
    clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, []);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    startAutoPlay();
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    startAutoPlay();
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
    startAutoPlay();
  };

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <span className="section-tag">Testimonials</span>
        <h2 className="section-title">What Our Users Say</h2>
        <p className="section-subtitle">
          Real experiences from food lovers and restaurant partners
        </p>

        <div className="testimonial-track">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className={`testimonial-card${index === currentIndex ? ' active' : ''}`}
            >
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <h4>{t.name}</h4>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="testimonial-controls"
          onMouseEnter={stopAutoPlay}
          onMouseLeave={startAutoPlay}
        >
          <button className="t-btn" onClick={goToPrev} aria-label="Previous testimonial">
            ‹
          </button>
          <div className="t-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`t-dot${index === currentIndex ? ' active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
          <button className="t-btn" onClick={goToNext} aria-label="Next testimonial">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
