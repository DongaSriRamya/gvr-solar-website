
import React from 'react';
import './Subsidy.css';

const steps = [
  {
    number: '01',
    title: 'Check Eligibility',
    description:
      'Check the latest scheme guidelines and confirm whether your residential property meets the eligibility requirements.',
  },
  {
    number: '02',
    title: 'Register Online',
    description:
      'Register through the official PM Surya Ghar portal and follow the application instructions.',
  },
  {
    number: '03',
    title: 'Install Solar System',
    description:
      'Choose an eligible vendor and get your rooftop solar system installed as per the applicable guidelines.',
  },
  {
    number: '04',
    title: 'Complete Verification',
    description:
      'Complete the required inspection, documentation and other formalities through the official portal.',
  },
];

function Subsidy() {
  return (
    <div className="subsidy-page">
      <section className="subsidy-banner">
        <div className="container">
          <span>GOVERNMENT SOLAR INITIATIVE</span>
          <h1>Solar Subsidy</h1>
          <p>
            Make the switch to solar energy with information about
            applicable government support schemes.
          </p>
        </div>
      </section>

      <section className="subsidy-intro section-padding">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=80"
                alt="Residential rooftop solar panels"
                className="subsidy-image"
              />
            </div>

            <div className="col-lg-6">
              <span className="subsidy-label">PM SURYA GHAR</span>
              <h2>PM Surya Ghar: Muft Bijli Yojana</h2>
              <p>
                PM Surya Ghar: Muft Bijli Yojana is a Government of
                India initiative that promotes rooftop solar
                installations for eligible residential households.
              </p>
              <p>
                The scheme provides financial assistance to eligible
                beneficiaries according to the latest government
                guidelines and applicable conditions.
              </p>
              <a
                href="https://pmsuryaghar.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="subsidy-link"
              >
                Visit Official Portal
                <i className="fas fa-external-link-alt"></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="subsidy-benefits">
        <div className="container">
          <div className="subsidy-heading">
            <span>WHY EXPLORE SOLAR SUBSIDY?</span>
            <h2>Benefits of Rooftop Solar</h2>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="subsidy-benefit-card">
                <i className="fas fa-wallet"></i>
                <h3>Financial Support</h3>
                <p>
                  Eligible households may receive financial assistance
                  under applicable government schemes.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="subsidy-benefit-card">
                <i className="fas fa-bolt"></i>
                <h3>Lower Electricity Bills</h3>
                <p>
                  Generate electricity from sunlight and potentially
                  reduce your dependence on grid electricity.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="subsidy-benefit-card">
                <i className="fas fa-leaf"></i>
                <h3>Clean Energy</h3>
                <p>
                  Support a cleaner environment by adopting renewable
                  solar energy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="subsidy-process section-padding">
        <div className="container">
          <div className="subsidy-heading">
            <span>HOW IT WORKS</span>
            <h2>Steps to Apply for Solar Subsidy</h2>
            <p>
              A general overview of the rooftop solar application
              process. Follow the official portal for current
              instructions.
            </p>
          </div>

          <div className="row g-4">
            {steps.map((step) => (
              <div className="col-md-6 col-lg-3" key={step.number}>
                <div className="subsidy-step-card">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="subsidy-note">
        <div className="container">
          <i className="fas fa-info-circle"></i>
          <div>
            <h3>Important Information</h3>
            <p>
              Subsidy eligibility, amounts, documentation and
              application procedures are governed by the latest
              official scheme guidelines. Please verify the details
              on the PM Surya Ghar portal before applying.
            </p>
          </div>
        </div>
      </section>

      <section className="subsidy-cta">
        <div className="container">
          <h2>Planning to Install Rooftop Solar?</h2>
          <p>
            Contact GVR Solar Power to discuss your rooftop solar
            requirements and understand the next steps.
          </p>
          <a href="/contact" className="subsidy-cta-btn">
            Contact Our Team
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Subsidy;
