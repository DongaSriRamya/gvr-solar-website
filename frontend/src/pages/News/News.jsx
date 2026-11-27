
import React from 'react';
import './News.css';

const newsItems = [
  {
    category: 'Company Updates',
    date: 'Company update',
    title: 'Latest Updates from GVR Solar Power',
    description:
      'Updates and announcements about GVR Solar Power and its solar energy services.',
    icon: 'fa-bullhorn',
  },
  {
    category: 'Solar Energy',
    date: 'Industry information',
    title: 'The Growing Importance of Solar Energy',
    description:
      'Learn how renewable energy and rooftop solar systems contribute to a sustainable future.',
    icon: 'fa-solar-panel',
  },
  {
    category: 'Government Schemes',
    date: 'Scheme information',
    title: 'Understanding Rooftop Solar Subsidy',
    description:
      'Explore government initiatives that encourage eligible households to adopt rooftop solar.',
    icon: 'fa-landmark',
  },
];

function News() {
  return (
    <div className="news-page">
      <section className="news-banner">
        <div className="container">
          <span>MEDIA & UPDATES</span>
          <h1>News & Updates</h1>
          <p>
            Stay informed about GVR Solar Power, renewable energy
            and the latest solar developments.
          </p>
        </div>
      </section>

      <section className="news-section section-padding">
        <div className="container">
          <div className="news-heading">
            <span>EXPLORE THE LATEST</span>
            <h2>News & Insights</h2>
            <p>
              Information and updates related to solar energy and
              sustainable power solutions.
            </p>
          </div>

          <div className="row g-4">
            {newsItems.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="news-card">
                  <div className="news-card-icon">
                    <i className={`fas ${item.icon}`}></i>
                  </div>

                  <div className="news-card-content">
                    <span className="news-category">
                      {item.category}
                    </span>

                    <p className="news-date">
                      <i className="far fa-calendar-alt"></i>
                      {item.date}
                    </p>

                    <h3>{item.title}</h3>
                    <p className="news-description">
                      {item.description}
                    </p>

                    <a
                      href="https://pmsuryaghar.gov.in/"
                      target="_blank"
                      rel="noreferrer"
                      className="news-read-link"
                    >
                      Learn More
                      <i className="fas fa-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="news-disclaimer">
            Note: These are informational placeholder cards, not
            published company news articles. Replace them with
            verified announcements and relevant article links.
          </p>
        </div>
      </section>

      <section className="news-cta">
        <div className="container">
          <h2>Want to Know More About Solar Energy?</h2>
          <p>
            Connect with GVR Solar Power for information about
            rooftop solar solutions.
          </p>
          <a href="/contact" className="news-cta-btn">
            Contact Us
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default News;
