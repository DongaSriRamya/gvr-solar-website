
import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="gvr-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-brand">
              GVR <span>SOLAR</span>
            </h3>

            <p className="footer-description">
              GVR Solar Power Pvt Ltd is committed to making clean,
              affordable and sustainable solar energy accessible
              through rooftop solar solutions.
            </p>

            <div className="footer-social">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/services">Residential Solar</Link></li>
              <li><Link to="/services">Commercial Solar</Link></li>
              <li><Link to="/services">Industrial Solar</Link></li>
              <li><Link to="/products">Solar Products</Link></li>
              <li><Link to="/subsidy">Solar Subsidy</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h4>Contact Information</h4>

            <div className="footer-contact-item">
              <i className="fas fa-phone-alt"></i>
              <div>
                <a href="tel:+919177127878">+91 91771 27878</a>
                <a href="tel:+919381626842">+91 93816 26842</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <i className="fas fa-envelope"></i>
              <a href="mailto:gvrsolar2013@gmail.com">
                gvrsolar2013@gmail.com
              </a>
            </div>

            <div className="footer-contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>Vijayawada, Andhra Pradesh, India</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} GVR Solar Power Pvt Ltd.
            All Rights Reserved.
          </p>
          <div>
            <Link to="/reviews">Reviews</Link>
            <Link to="/news">News</Link>
            <Link to="/gallery">Gallery</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
