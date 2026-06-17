import './Vision.css';

function Vision() {
  return (
    <section id="vision" className="section vision">
      <div className="container">
        <div className="split-layout">
          <div className="split-image" data-animate>
            <div className="image-placeholder vision-img">
              <span className="img-emoji">🌍</span>
              <span className="floating-badge">Since 2021</span>
            </div>
          </div>
          <div className="split-content" data-animate>
            <span className="section-tag">Our Vision</span>
            <h2 className="section-title">
              A World Where Every Meal <span className="highlight">Matters</span>
            </h2>
            <p>
              We envision a future where discovering and booking extraordinary dining
              experiences is effortless — where every meal becomes a moment worth
              savoring, and every restaurant has the platform to shine.
            </p>
            <ul className="check-list">
              <li>
                <span className="check">✓</span> Connecting food lovers with curated experiences
              </li>
              <li>
                <span className="check">✓</span> Empowering restaurants to reach new audiences
              </li>
              <li>
                <span className="check">✓</span> Building a global community around great food
              </li>
              <li>
                <span className="check">✓</span> Making every dining moment memorable
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Vision;
