import './About.css';

const FEATURES = [
  {
    icon: '📱',
    title: 'Easy Booking',
    desc: 'Reserve your table in seconds with our intuitive booking system. No calls, no waiting — just seamless reservations at your fingertips.',
  },
  {
    icon: '🍕',
    title: 'Pre-Order Meals',
    desc: 'Browse menus and pre-order your favourite dishes ahead of time. Walk in and enjoy your meal without the wait.',
  },
  {
    icon: '⭐',
    title: 'Curated Reviews',
    desc: 'Read trusted reviews from real diners. Our curated feedback helps you find the perfect restaurant for every occasion.',
  },
  {
    icon: '🎁',
    title: 'Rewards & Offers',
    desc: 'Earn points with every booking and unlock exclusive deals. The more you dine, the more you save with FeastBook rewards.',
  },
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-header" data-animate>
          <span className="section-tag">Why FeastBook?</span>
          <h2 className="section-title">
            Everything You Need for the Perfect Dining Experience
          </h2>
          <p className="section-desc">
            We bring together the best restaurants, real-time availability,
            and exclusive perks — all in one place.
          </p>
        </div>

        <div className="about-grid">
          {FEATURES.map((feature) => (
            <div className="about-card" key={feature.title} data-animate>
              <div className="about-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
