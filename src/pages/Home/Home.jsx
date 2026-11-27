import './Home.css';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 hero-content">
              <span className="hero-tag">
                CLEAN ENERGY. BRIGHTER FUTURE.
              </span>

              <h1>
                Power Your Future With
                <span> Solar Energy</span>
              </h1>

              <p>
                Make the switch to clean, affordable and sustainable
                solar energy with GVR Solar Power Pvt Ltd.
              </p>

              <div className="hero-buttons">
                <a href="/contact" className="btn btn-success">
                  Get a Free Quote
                </a>

                <a href="/about" className="btn btn-outline-success">
                  Learn More
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900"
                alt="Solar panels"
                className="hero-image"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Company Highlights */}
      <section className="highlights-section">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-4 highlight-item">
              <h2>2013</h2>
              <p>Established</p>
            </div>

            <div className="col-md-4 highlight-item">
              <h2>12+</h2>
              <p>Years of Experience</p>
            </div>

            <div className="col-md-4 highlight-item">
              <h2>100%</h2>
              <p>Commitment to Clean Energy</p>
            </div>

          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900"
                alt="Solar energy installation"
                className="home-about-image"
              />
            </div>

            <div className="col-lg-6 home-about-content">
              <span className="section-label">ABOUT GVR SOLAR</span>

              <h2>Building a Sustainable Tomorrow</h2>

              <p>
                GVR Solar Power Pvt Ltd was established in March 2013
                with a vision to make solar energy accessible and
                affordable.
              </p>

              <p>
                Based in Vijayawada, Andhra Pradesh, we focus on
                providing rooftop solar solutions for residential,
                commercial and industrial customers.
              </p>

              <a href="/about" className="btn btn-success">
                Discover More
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services-section section-padding">
        <div className="container">

          <div className="text-center section-heading">
            <span className="section-label">WHAT WE OFFER</span>
            <h2>Our Solar Solutions</h2>
            <p>Clean energy solutions for every requirement.</p>
          </div>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="service-card">
                <i className="fas fa-house-chimney"></i>
                <h4>Residential Solar</h4>
                <p>
                  Efficient rooftop solar systems for homes
                  and apartments.
                </p>
                <a href="/services">Learn More →</a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <i className="fas fa-building"></i>
                <h4>Commercial Solar</h4>
                <p>
                  Reduce electricity costs with commercial
                  rooftop solar solutions.
                </p>
                <a href="/services">Learn More →</a>
              </div>
            </div>

            <div className="col-md-4">
              <div className="service-card">
                <i className="fas fa-industry"></i>
                <h4>Industrial Solar</h4>
                <p>
                  Scalable solar energy solutions for
                  industrial requirements.
                </p>
                <a href="/services">Learn More →</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="home-cta">
        <div className="container text-center">
          <h2>Ready to Switch to Solar?</h2>
          <p>Let's build a cleaner and greener future together.</p>
          <a href="/contact" className="btn btn-light">
            Contact Us Today
          </a>
        </div>
      </section>

    </>
  );
}

export default Home;