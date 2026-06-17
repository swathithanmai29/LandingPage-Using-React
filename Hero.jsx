import { useState, useEffect, useRef } from 'react';
import './Hero.css';

const STATS = [
  { target: 2500, suffix: '+', label: 'Restaurants' },
  { target: 18000, suffix: '+', label: 'Happy Diners' },
  { target: 150, suffix: '+', label: 'Cities' },
];

function useCountUp(target, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime = null;
    let animationFrame;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, shouldStart]);

  return count;
}

export default function Hero({ onBookClick }) {
  const statsRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const counts = STATS.map((stat) => useCountUp(stat.target, 2000, isVisible));

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-tag">— Welcome to FeastBook —</p>

        <h1 className="hero-title">
          Savour Every Moment,
          <br />
          <span className="hero-highlight">Book Every Bite.</span>
        </h1>

        <p className="hero-desc">
          Discover and reserve the finest dining experiences around you.
          From cozy cafés to Michelin-star restaurants, FeastBook makes
          every meal an occasion worth remembering.
        </p>

        <div className="hero-actions">
          <button className="btn-primary" onClick={onBookClick}>
            Reserve Now
          </button>
          <a href="#about" className="btn-outline">
            Learn More
          </a>
        </div>

        <div className="hero-stats" ref={statsRef}>
          {STATS.map((stat, i) => (
            <div className="stat" key={stat.label}>
              <div className="stat-num">
                {counts[i]}
                {stat.suffix}
              </div>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-hint">
        Scroll Down
        <div className="scroll-arrow" />
      </div>
    </section>
  );
}
