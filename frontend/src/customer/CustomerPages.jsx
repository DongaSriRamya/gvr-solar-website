import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CustomerPages.css';

const API_BASE = `${import.meta.env.VITE_API_BASE_URL}/api/customer`;


// ======================================================
// CUSTOMER REGISTRATION
// ======================================================

export function CustomerRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    mobile_number: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Registration failed');
      }

      alert('Registration successful! Please login.');

      navigate('/customer/login');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-page">

      <div className="customer-card">

        <div className="customer-heading">
          <h2>Create Your Account</h2>
          <p>Join GVR Solar and explore our solar solutions.</p>
        </div>

        {error && <div className="customer-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="customer-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              placeholder="Enter your full name"
              value={form.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="mobile_number"
              placeholder="Enter 10-digit mobile number"
              value={form.mobile_number}
              onChange={handleChange}
              maxLength="10"
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <small>
              Minimum 8 characters, including uppercase, lowercase and a number.
            </small>
          </div>

          <button
            type="submit"
            className="customer-submit-btn"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>

        </form>

        <p className="customer-switch">
          Already have an account?
          <Link to="/customer/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}


// ======================================================
// CUSTOMER LOGIN
// ======================================================

export function CustomerLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email_or_mobile: '',
    password: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || 'Login failed');
      }

      localStorage.setItem('customer_access_token', data.access_token);

window.dispatchEvent(new Event('customer-auth-change'));

// Redirect directly to Customer Dashboard
navigate('/customer/dashboard');

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-page">

      <div className="customer-card">

        <div className="customer-heading">
          <h2>Customer Login</h2>
          <p>Welcome back to GVR Solar.</p>
        </div>

        {error && <div className="customer-error">{error}</div>}

        <form onSubmit={handleSubmit}>

          <div className="customer-form-group">
            <label>Email or Mobile Number</label>
            <input
              type="text"
              name="email_or_mobile"
              placeholder="Enter email or mobile number"
              value={form.email_or_mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="customer-submit-btn"
            disabled={loading}
          >
            {loading ? 'Logging In...' : 'Login'}
          </button>

        </form>

        <p className="customer-switch">
          Don't have an account?
          <Link to="/customer/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}


// ======================================================
// CUSTOMER PROFILE
// ======================================================

export function CustomerProfile() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('customer_access_token');

  useEffect(() => {

    const fetchProfile = async () => {

      if (!token) {
        navigate('/customer/login');
        return;
      }

      try {

        const response = await fetch(`${API_BASE}/profile`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to retrieve profile');
        }

        setCustomer(data.customer);
        setFullName(data.customer.full_name);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();

  }, [token, navigate]);


  const updateProfile = async (e) => {

    e.preventDefault();
    setError('');

    try {

      const response = await fetch(`${API_BASE}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: fullName,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Profile update failed');
      }

      setCustomer(data.customer);

      alert('Profile updated successfully!');

    } catch (err) {
      setError(err.message);
    }
  };


  const handleLogout = () => {

    localStorage.removeItem('customer_access_token');

    window.dispatchEvent(new Event('customer-auth-change'));

    navigate('/customer/login');
  };


  if (loading) {
    return <div className="customer-page">Loading profile...</div>;
  }


  if (error && !customer) {
    return (
      <div className="customer-page">

        <div className="customer-card">

          <div className="customer-error">{error}</div>

          <button
            className="customer-submit-btn"
            onClick={handleLogout}
          >
            Back to Login
          </button>

        </div>

      </div>
    );
  }


  if (!customer) return null;


  return (
    <div className="customer-page">

      <div className="customer-card">

        <div className="customer-heading">
          <h2>My Profile</h2>
          <p>View and update your customer information.</p>
        </div>

        {error && <div className="customer-error">{error}</div>}

        <form onSubmit={updateProfile}>

          <div className="customer-form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="customer-form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={customer.email}
              readOnly
            />
          </div>

          <div className="customer-form-group">
            <label>Mobile Number</label>
            <input
              type="text"
              value={customer.mobile_number}
              readOnly
            />
          </div>

          <button
            type="submit"
            className="customer-submit-btn"
          >
            Update Profile
          </button>

        </form>

        <button
          type="button"
          className="customer-logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

        <p className="customer-switch">
          <Link to="/customer/dashboard">Back to Dashboard</Link>
        </p>

      </div>

    </div>
  );
}


// ======================================================
// CUSTOMER DASHBOARD
// ======================================================

export function CustomerDashboard() {

  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('customer_access_token');


  useEffect(() => {

    const fetchCustomer = async () => {

      if (!token) {
        navigate('/customer/login');
        return;
      }

      try {

        const response = await fetch(`${API_BASE}/profile`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to load dashboard');
        }

        setCustomer(data.customer);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCustomer();

  }, [token, navigate]);


  const handleLogout = () => {

    localStorage.removeItem('customer_access_token');

    window.dispatchEvent(new Event('customer-auth-change'));

    navigate('/customer/login');
  };


  if (loading) {
    return (
      <div className="customer-dashboard-loading">
        Loading Dashboard...
      </div>
    );
  }


  if (error || !customer) {
    return (
      <div className="customer-dashboard-loading">

        <p>{error || 'Unable to load customer details.'}</p>

        <button
          onClick={handleLogout}
          className="customer-submit-btn"
        >
          Back to Login
        </button>

      </div>
    );
  }


  return (

    <div className="customer-dashboard">

      {/* SIDEBAR */}

      <aside className="customer-sidebar">

        <div className="dashboard-brand">
          <h2>GVR SOLAR</h2>
          <p>Customer Portal</p>
        </div>


        <nav className="dashboard-nav">

          <Link to="/customer/dashboard" className="active">
            <span>▦</span>
            Dashboard
          </Link>

          <Link to="/customer/profile">
            <span>👤</span>
            My Profile
          </Link>

          <Link to="/products">
            <span>☀</span>
            Solar Products
          </Link>

          <Link to="/projects">
            <span>▤</span>
            Our Projects
          </Link>

          <Link to="/contact">
            <span>✉</span>
            Contact / Enquiry
          </Link>

          <Link to="/services">
            <span>⚙</span>
            Our Services
          </Link>

        </nav>


        <button
          className="dashboard-logout"
          onClick={handleLogout}
        >
          ↪ Logout
        </button>

      </aside>


      {/* DASHBOARD MAIN CONTENT */}

      <main className="customer-dashboard-main">


        {/* HEADER */}

        <header className="dashboard-header">

          <div>
            <h2>Customer Dashboard</h2>
            <p>Welcome to your GVR Solar customer portal.</p>
          </div>


          <div className="dashboard-user">

            <div className="dashboard-avatar">
              {customer.full_name?.charAt(0)?.toUpperCase() || 'C'}
            </div>

            <div>
              <strong>{customer.full_name}</strong>
              <small>Customer</small>
            </div>

          </div>

        </header>


        {/* WELCOME SECTION */}

        <section className="dashboard-welcome">

          <div>
            <h1>Welcome, {customer.full_name}! 👋</h1>

            <p>
              Manage your account and explore our solar energy solutions
              from one place.
            </p>
          </div>


          <Link
            to="/products"
            className="dashboard-explore-btn"
          >
            Explore Solar Solutions →
          </Link>

        </section>


        {/* DASHBOARD CARDS */}

        <section className="dashboard-summary">


          <div className="dashboard-summary-card">

            <span className="summary-icon">👤</span>

            <h3>My Profile</h3>

            <p>Manage your personal information.</p>

            <Link to="/customer/profile">
              View Profile →
            </Link>

          </div>


          <div className="dashboard-summary-card">

            <span className="summary-icon">☀</span>

            <h3>Solar Products</h3>

            <p>Explore our solar products and solutions.</p>

            <Link to="/products">
              Explore Products →
            </Link>

          </div>


          <div className="dashboard-summary-card">

            <span className="summary-icon">🏗</span>

            <h3>Our Projects</h3>

            <p>Discover our completed solar projects.</p>

            <Link to="/projects">
              View Projects →
            </Link>

          </div>


          <div className="dashboard-summary-card">

            <span className="summary-icon">✉</span>

            <h3>Contact / Enquiry</h3>

            <p>Connect with our team for solar enquiries.</p>

            <Link to="/contact">
              Submit Enquiry →
            </Link>

          </div>


        </section>


        {/* ACCOUNT INFORMATION */}

        <section className="dashboard-account">

          <div className="dashboard-section-heading">

            <h2>Account Information</h2>

            <Link to="/customer/profile">
              Edit Profile →
            </Link>

          </div>


          <div className="dashboard-account-details">

            <div>
              <label>Customer Name</label>
              <strong>{customer.full_name}</strong>
            </div>

            <div>
              <label>Email Address</label>
              <strong>{customer.email}</strong>
            </div>

            <div>
              <label>Mobile Number</label>
              <strong>{customer.mobile_number}</strong>
            </div>

          </div>

        </section>


        {/* FOOTER */}

        <footer className="dashboard-footer">
          © {new Date().getFullYear()} GVR Solar. All Rights Reserved.
        </footer>


      </main>

    </div>

  );
}