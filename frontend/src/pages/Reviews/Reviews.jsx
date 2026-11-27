
import React from 'react';
import './Reviews.css';

const reviews = [
  {
    name: 'Customer Name 1',
    location: 'Vijayawada',
    rating: 5,
    review:
      'Customer feedback will be displayed here after receiving and verifying the actual review.',
  },
  {
    name: 'Customer Name 2',
    location: 'Andhra Pradesh',
    rating: 5,
    review:
      'Customer feedback will be displayed here after receiving and verifying the actual review.',
  },
  {
    name: 'Customer Name 3',
    location: 'Andhra Pradesh',
    rating: 4,
    review:
      'Customer feedback will be displayed here after receiving and verifying the actual review.',
  },
];

function Reviews() {
  return (
    <div className="reviews-page">
      <section className="reviews-banner">
        <div className="container">
          <span>TESTIMONIALS</span>
          <h1>Customer Reviews</h1>
          <p>
            Hear from customers about their solar journey and
            experience with GVR Solar Power.
          </p>
        </div>
      </section>

      <section className="reviews-section section-padding">
        <div className="container">
          <div className="reviews-heading">
            <span>WHAT CUSTOMERS SAY</span>
            <h2>Customer Experiences</h2>
            <p>
              We value customer feedback and continuously work to
              improve our services.
            </p>
          </div>

          <div className="row g-4">
            {reviews.map((review, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="review-card">
                  <div className="review-quote">
                    <i className="fas fa-quote-right"></i>
                  </div>

                  <div className="review-stars">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        key={star}
                        className={
                          star <= review.rating
                            ? 'fas fa-star'
                            : 'far fa-star'
                        }
                      ></i>
                    ))}
                  </div>

                  <p className="review-text">{review.review}</p>

                  <div className="review-customer">
                    <div className="review-avatar">
                      <i className="fas fa-user"></i>
                    </div>

                    <div>
                      <h3>{review.name}</h3>
                      <span>{review.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="reviews-disclaimer">
            Note: These are sample review placeholders, not verified
            customer testimonials. Replace them with genuine customer
            feedback after obtaining permission.
          </p>
        </div>
      </section>

      <section className="reviews-cta">
        <div className="container">
          <h2>Your Feedback Matters!</h2>
          <p>
            Have you experienced our services? We would love to hear
            your feedback.
          </p>

          <a
            href="mailto:gvrsolar2013@gmail.com?subject=GVR%20Solar%20Customer%20Feedback"
            className="reviews-cta-btn"
          >
            Share Your Feedback
            <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Reviews;
