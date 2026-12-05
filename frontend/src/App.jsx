import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

// Common Components
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';

// Public Website Pages
import Home from './pages/Home/Home.jsx';
import About from './pages/About/About.jsx';
import Services from './pages/Services/Services.jsx';
import Products from './pages/Products/Products.jsx';
import Subsidy from './pages/Subsidy/Subsidy.jsx';
import Projects from './pages/Projects/Projects.jsx';
import Gallery from './pages/Gallery/Gallery.jsx';
import Reviews from './pages/Reviews/Reviews.jsx';
import News from './pages/News/News.jsx';
import Contact from './pages/Contact/Contact.jsx';

// Customer Pages (Single Import)
import {
  CustomerRegister,
  CustomerLogin,
  CustomerProfile,
  CustomerDashboard,
} from './customer/CustomerPages.jsx';

// Protected Route
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('customer_access_token');

  return token ? children : <Navigate to="/customer/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">

        <Navbar />

        <main>
          <Routes>

            {/* Public Website Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/subsidy" element={<Subsidy />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />

            {/* Customer Routes */}
            <Route
              path="/customer/register"
              element={<CustomerRegister />}
            />

            <Route
              path="/customer/login"
              element={<CustomerLogin />}
            />

            <Route
              path="/customer/profile"
              element={
                <ProtectedRoute>
                  <CustomerProfile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/customer/dashboard"
              element={
                <ProtectedRoute>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            />

            {/* Unknown URLs */}
            <Route path="*" element={<Navigate to="/" replace />} />

          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;