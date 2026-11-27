
import React from 'react';
import './Gallery.css';

const galleryImages = [
  {
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80',
    title: 'Solar Panel Installation',
    category: 'Installation',
  },
  {
    image:
      'https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=900&q=80',
    title: 'Commercial Solar System',
    category: 'Commercial',
  },
  {
    image:
      'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80',
    title: 'Rooftop Solar Panels',
    category: 'Residential',
  },
  {
    image:
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80',
    title: 'Clean Energy Solutions',
    category: 'Solar Energy',
  },
  {
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80',
    title: 'Renewable Energy',
    category: 'Solar Energy',
  },
  {
    image:
      'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&w=900&q=80',
    title: 'Solar Power Project',
    category: 'Installation',
  },
];

function Gallery() {
  return (
    <div className="gallery-page">
      <section className="gallery-banner">
        <div className="container">
          <span>OUR GALLERY</span>
          <h1>Solar Gallery</h1>
          <p>
            A glimpse into solar energy, rooftop installations and
            renewable power solutions.
          </p>
        </div>
      </section>

      <section className="gallery-section section-padding">
        <div className="container">
          <div className="gallery-heading">
            <span>OUR WORK IN PICTURES</span>
            <h2>Explore Our Gallery</h2>
            <p>
              Discover the possibilities of clean and sustainable
              solar energy.
            </p>
          </div>

          <div className="row g-4">
            {galleryImages.map((item, index) => (
              <div className="col-md-6 col-lg-4" key={index}>
                <div className="gallery-card">
                  <img src={item.image} alt={item.title} />

                  <div className="gallery-overlay">
                    <span>{item.category}</span>
                    <h3>{item.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="gallery-disclaimer">
            Note: These are illustrative solar-related images.
            Replace them with verified GVR Solar project photographs.
          </p>
        </div>
      </section>

      <section className="gallery-cta">
        <div className="container">
          <h2>Want Solar Power for Your Property?</h2>
          <p>
            Get in touch with GVR Solar Power to discuss your
            installation requirements.
          </p>
          <a href="/contact" className="gallery-cta-btn">
            Contact Us <i className="fas fa-arrow-right"></i>
          </a>
        </div>
      </section>
    </div>
  );
}

export default Gallery;
