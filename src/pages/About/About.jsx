
import './About.css';

function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="about-banner">
        <div className="container">
          <span>WHO WE ARE</span>
          <h1>About GVR Solar</h1>
          <p>Powering a sustainable future through clean energy.</p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="about-intro section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000"
                alt="Solar energy"
                className="about-main-image"
              />
            </div>

            <div className="col-lg-6">
              <span className="about-label">OUR COMPANY</span>
              <h2>Making Solar Energy Accessible to Everyone</h2>

              <p>
                GVR Solar Power Pvt Ltd was established in March 2013
                with a vision to promote affordable and sustainable
                solar energy solutions.
              </p>

              <p>
                Based in Vijayawada, Andhra Pradesh, our focus is on
                rooftop solar power solutions for residential,
                commercial and industrial customers.
              </p>

              <p>
                We believe clean energy can help customers reduce
                electricity expenses while contributing to a greener
                environment.
              </p>

              <div className="about-company-details">
                <div>
                  <i className="fas fa-calendar-check"></i>
                  <span>Established: March 2013</span>
                </div>
                <div>
                  <i className="fas fa-location-dot"></i>
                  <span>Vijayawada, Andhra Pradesh</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section section-padding">
        <div className="container">
          <div className="text-center about-heading">
            <span className="about-label">OUR PURPOSE</span>
            <h2>Mission & Vision</h2>
            <p>Our commitment to a cleaner and sustainable future.</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <div className="mission-card">
                <div className="mission-icon">
                  <i className="fas fa-bullseye"></i>
                </div>
                <h3>Our Mission</h3>
                <p>
                  To make solar energy affordable and accessible
                  through reliable rooftop solar solutions and
                  customer-focused service.
                </p>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mission-card">
                <div className="mission-icon">
                  <i className="fas fa-eye"></i>
                </div>
                <h3>Our Vision</h3>
                <p>
                  To contribute to a sustainable future by encouraging
                  the adoption of clean and renewable energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-us-section section-padding">
        <div className="container">
          <div className="text-center about-heading">
            <span className="about-label">WHY GVR SOLAR</span>
            <h2>Why Choose Us?</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="why-card">
                <i className="fas fa-calendar-alt"></i>
                <h4>Established Experience</h4>
                <p>
                  Serving the solar energy sector since March 2013.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-card">
                <i className="fas fa-solar-panel"></i>
                <h4>Solar Solutions</h4>
                <p>
                  Rooftop solar solutions for residential,
                  commercial and industrial requirements.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="why-card">
                <i className="fas fa-leaf"></i>
                <h4>Sustainable Energy</h4>
                <p>
                  Supporting the transition towards clean,
                  renewable energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="about-cta">
        <div className="container text-center">
          <h2>Let's Build a Greener Future Together</h2>
          <p>Talk to our team about your solar energy requirements.</p>
          <a href="/contact" className="btn btn-light">
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}

export default About;
