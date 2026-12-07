import React from 'react';
import {Link} from 'react-router-dom';
import {title} from '../config/site';
import './CustomerDashboard.css';

export function Dashboard({data}) {
  return (
    <div className="cards">
      {Object.entries(data || {}).map(([key, value]) => (
        <article key={key}>
          <h3>{title(key)}</h3>
          <strong className="metric">{value}</strong>
          <p>
            <Link to={'/admin/' + (['photos', 'videos'].includes(key) ? 'media' : key)}>
              Manage →
            </Link>
          </p>
        </article>
      ))}
    </div>
  );
}

export function CustomerDashboard({data = {}}) {
  const customerName = data.customer_name || 'Customer';

  const cards = [
    {
      title: 'My Profile',
      description: 'View and update your account information.',
      link: '/customer/profile',
      icon: '👤'
    },
    {
      title: 'My Addresses',
      description: 'Manage your saved addresses.',
      link: '/customer/addresses',
      icon: '📍'
    },
    {
      title: 'My Enquiries',
      description: 'View your submitted enquiries.',
      link: '/customer/enquiries',
      icon: '📩'
    },
    {
      title: 'My Projects',
      description: 'Explore your project information.',
      link: '/customer/projects',
      icon: '☀️'
    },
    {
      title: 'Solar Products',
      description: 'Explore our available solar products.',
      link: '/customer/explore/products',
      icon: '🔆'
    },
    {
      title: 'Our Services',
      description: 'Discover our solar services.',
      link: '/customer/explore/services',
      icon: '🛠️'
    },
    {
      title: 'Contact Us',
      description: 'Contact our team for assistance.',
      link: '/customer/explore/contact',
      icon: '☎️'
    }
  ];

  return (
    <div className="customer-dashboard">
      <section className="customer-dashboard-welcome">
        <div>
          <span className="customer-dashboard-label">CUSTOMER PORTAL</span>
          <h2>Welcome, {customerName}!</h2>
          <p>Manage your account and explore GVR Solar services.</p>
        </div>
        <div className="customer-dashboard-sun">☀️</div>
      </section>

      <section className="customer-dashboard-account">
        <h2>Account Information</h2>

        <div className="customer-dashboard-account-grid">
          <div>
            <span>Customer Name</span>
            <strong>{data.customer_name || 'Not available'}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{data.contact_email || 'Not available'}</strong>
          </div>

          <div>
            <span>Mobile Number</span>
            <strong>{data.contact_mobile || 'Not available'}</strong>
          </div>
        </div>

        <Link to="/customer/profile" className="customer-dashboard-edit">
          View / Edit Profile →
        </Link>
      </section>

      <section className="customer-dashboard-section">
        <h2>Quick Access</h2>

        <div className="customer-dashboard-grid">
          {cards.map((card) => (
            <Link
              to={card.link}
              className="customer-dashboard-card"
              key={card.title}
            >
              <span className="customer-dashboard-icon">{card.icon}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="customer-dashboard-arrow">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      <footer className="customer-dashboard-footer">
        © {new Date().getFullYear()} GVR Solar. All Rights Reserved.
      </footer>
    </div>
  );
}
