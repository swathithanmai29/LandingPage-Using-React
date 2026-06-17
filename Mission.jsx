import './Mission.css';

function Mission() {
  return (
    <section id="mission" className="section mission">
      <div className="container">
        <div className="split-layout reverse">
          <div className="split-content" data-animate>
            <span className="section-tag">Our Mission</span>
            <h2 className="section-title">
              Delivering Delight, One Booking <span className="highlight">at a Time</span>
            </h2>
            <p>
              Our mission is to revolutionize the way people discover, book, and enjoy
              dining experiences — making it seamless for diners and empowering for
              restaurants everywhere.
            </p>
            <div className="mini-card">
              <span className="mini-num">01</span>
              <div>
                <h4>For Diners</h4>
                <p>Effortless discovery and booking of the best dining experiences near you.</p>
              </div>
            </div>
            <div className="mini-card">
              <span className="mini-num">02</span>
              <div>
                <h4>For Restaurants</h4>
                <p>Powerful tools to manage bookings, grow visibility, and delight guests.</p>
              </div>
            </div>
            <div className="mini-card">
              <span className="mini-num">03</span>
              <div>
                <h4>For Communities</h4>
                <p>Bringing people together through shared love for food and culture.</p>
              </div>
            </div>
          </div>
          <div className="split-image" data-animate>
            <div className="image-placeholder mission-img">
              <span className="img-emoji">🚀</span>
              <span className="floating-badge bottom-right">150+ Cities</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Mission;
