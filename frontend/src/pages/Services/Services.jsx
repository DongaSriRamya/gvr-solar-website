
import { Link } from 'react-router-dom';
import './Services.css';

const services = [
  {
    icon: 'fa-house-chimney',
    title: 'Residential Solar',
    subtitle: 'Solar Power for Your Home',
    description:
      'Generate clean electricity for your home with rooftop solar solutions designed for residential properties.',
    features: [
      'Rooftop solar installation',
      'Solar panel and inverter solutions',
      'Electricity bill savings',
      'System consultation'
    ]
  },
  {
    icon: 'fa-building',
    title: 'Commercial Solar',
    subtitle: 'Power Your Business',
    description:
      'Explore solar energy solutions for offices, shops, commercial buildings and business establishments.',
    features: [
      'Commercial rooftop solar',
      'Energy cost optimisation',
      'System design consultation',
      'Installation support'
    ]
  },
  {
    icon: 'fa-industry',
    title: 'Industrial Solar',
    subtitle: 'Energy for Industries',
    description:
      'Explore scalable rooftop solar solutions for factories, warehouses and industrial facilities.',
    features: [
      'Industrial rooftop systems',
      'Capacity planning',
      'Solar equipment solutions',
      'Project consultation'
    ]
  }
];

function Services() {
  return (
    <>
      {/* Page Banner */}
      <section className="services-banner">
        <div className="container">
          <span>OUR SERVICES</span>
          <h1>Solar Solutions for Every Need</h1>
          <p>
            Reliable rooftop solar solutions for homes,
            businesses and industries.
          </p>
          <Link to="/contact" className="btn btn-light">
            Get a Free Quote
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="services-intro section-padding">
        <div className="container text-center">
          <span className="services-label">WHAT WE DO</span>
          <h2>Our Solar Energy Solutions</h2>
          <p>
            At GVR Solar Power Pvt Ltd, we focus on providing
            rooftop solar solutions for different energy
            requirements. Explore our service categories.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="services-list-section">
        <div className="container">
          <div className="row g-4">
            {services.map((service, index) => (
              <div className="col-lg-4 col-md-6" key={service.title}>
                <div className="service-detail-card">
                  <div className="service-icon">
                    <i className={`fas ${service.icon}`}></i>
                  </div>

                  <span className="service-number">
                    0{index + 1}
                  </span>

                  <h3>{service.title}</h3>
                  <h6>{service.subtitle}</h6>

                  <p>{service.description}</p>

                  <ul>
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <i className="fas fa-check-circle"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="service-link">
                    Enquire Now <i className="fas fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="service-process section-padding">
        <div className="container">
          <div className="text-center services-heading">
            <span className="services-label">HOW IT WORKS</span>
            <h2>Your Journey Towards Solar Energy</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-3">
              <div className="process-card">
                <div className="process-icon">01</div>
                <h4>Consultation</h4>
                <p>Discuss your solar energy requirements with our team.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="process-card">
                <div className="process-icon">02</div>
                <h4>Assessment</h4>
                <p>Understand the property and installation requirements.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="process-card">
                <div className="process-icon">03</div>
                <h4>Installation</h4>
                <p>Proceed with the planned solar installation.</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="process-card">
                <div className="process-icon">04</div>
                <h4>Support</h4>
                <p>Get assistance regarding your solar system.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="container text-center">
          <h2>Looking for the Right Solar Solution?</h2>
          <p>Contact GVR Solar Power Pvt Ltd to discuss your requirements.</p>
          <Link to="/contact" className="btn btn-light">
            Talk to Our Team
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
