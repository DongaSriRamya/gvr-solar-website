
import { useState } from "react";
import "./App.css";

const initialProducts = [
  { id: 1, name: "Solar Panel 550W", category: "Solar Panel", stock: 45, price: 12500 },
  { id: 2, name: "Solar Inverter 5KW", category: "Inverter", stock: 12, price: 48000 },
  { id: 3, name: "Solar Battery", category: "Battery", stock: 20, price: 18000 },
  { id: 4, name: "Solar Mounting Structure", category: "Accessories", stock: 8, price: 6500 },
];

const services = [
  ["fa-house", "Residential Solar", "Solar solutions for homes to reduce electricity expenses."],
  ["fa-building", "Commercial Solar", "Energy solutions for offices, shops and commercial buildings."],
  ["fa-industry", "Industrial Solar", "Scalable rooftop solar installations for industries."],
];

const projects = [
  { name: "Residential Rooftop Installation", type: "Residential", image: "photo-1509391366360-2e959784a276" },
  { name: "Commercial Solar Installation", type: "Commercial", image: "photo-1497435334941-8c899ee9e8e9" },
  { name: "Solar Energy Project", type: "Solar Installation", image: "photo-1508514177221-188b1cf16e9d" },
];

function App() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({
    name: "", category: "Solar Panel", stock: "", price: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [loggedIn, setLoggedIn] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  const goTo = (nextPage) => {
    setPage(nextPage);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim()) return;

    if (editingId) {
      setProducts(products.map((p) =>
        p.id === editingId
          ? { ...p, ...newProduct, stock: Number(newProduct.stock), price: Number(newProduct.price) }
          : p
      ));
      setEditingId(null);
    } else {
      setProducts([...products, {
        ...newProduct,
        id: Date.now(),
        stock: Number(newProduct.stock),
        price: Number(newProduct.price),
      }]);
    }

    setNewProduct({ name: "", category: "Solar Panel", stock: "", price: "" });
  };

  const editProduct = (product) => {
    setEditingId(product.id);
    setNewProduct({
      name: product.name,
      category: product.category,
      stock: product.stock,
      price: product.price,
    });
  };

  const deleteProduct = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
  const lowStock = products.filter((p) => p.stock < 10).length;

  const navItems = [
    ["Home", "home"],
    ["About Us", "about"],
    ["Services", "services"],
    ["Products", "products"],
    ["Subsidy", "subsidy"],
    ["Projects", "projects"],
    ["Gallery", "gallery"],
    ["Contact", "contact"],
  ];

  const imageUrl = (id, width = 900) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><i className="fa-solid fa-location-dot"></i> Vijayawada, Andhra Pradesh</span>
          <span><i className="fa-solid fa-phone"></i> +91 91771 27878 | +91 93816 26842</span>
        </div>
      </div>

      <nav className="navbar main-nav">
        <div className="container">
          <button className="navbar-brand brand" onClick={() => goTo("home")}>
            <span className="brand-icon"><i className="fa-solid fa-sun"></i></span>
            <span><strong>GVR SOLAR</strong><small>POWERING A BRIGHTER FUTURE</small></span>
          </button>

          <button className="navbar-toggler" onClick={() => setMenuOpen(!menuOpen)}>
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className={`nav-links ${menuOpen ? "show" : ""}`}>
            {navItems.map(([label, value]) => (
              <button key={value} onClick={() => goTo(value)}>{label}</button>
            ))}
            <button className="nav-quote" onClick={() => goTo("contact")}>Get a Quote</button>
            <button className="admin-nav" onClick={() => goTo("admin-login")}>
              <i className="fa-solid fa-lock"></i> Admin
            </button>
          </div>
        </div>
      </nav>

      {page === "home" && (
        <>
          <section className="hero" id="home">
            <div className="container hero-content">
              <div className="hero-copy">
                <span className="eyebrow">CLEAN ENERGY. SMARTER LIVING.</span>
                <h1>Power Your Future With The <span>Sun.</span></h1>
                <p>Switch to clean, reliable and affordable solar energy. Let GVR Solar help you take control of your energy future.</p>
                <div className="hero-actions">
                  <button className="btn-primary-custom" onClick={() => goTo("contact")}>Get a Free Consultation <i className="fa-solid fa-arrow-right"></i></button>
                  <button className="btn-outline-custom" onClick={() => goTo("services")}>Explore Solutions</button>
                </div>
                <div className="hero-note"><i className="fa-solid fa-circle-check"></i> Solutions for homes, businesses and industries</div>
              </div>
            </div>
            <div className="hero-bottom">
              <div className="container hero-bottom-inner">
                <span><i className="fa-solid fa-solar-panel"></i> Rooftop Solar Solutions</span>
                <span><i className="fa-solid fa-leaf"></i> Sustainable Energy</span>
                <span><i className="fa-solid fa-house"></i> Residential & Commercial</span>
              </div>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <div className="row align-items-center g-5">
                <div className="col-lg-6">
                  <img className="feature-image" src={imageUrl("photo-1509391366360-2e959784a276")} alt="Solar panels" />
                </div>
                <div className="col-lg-6">
                  <span className="section-label">ABOUT GVR SOLAR</span>
                  <h2 className="section-title">A Brighter Future Starts With <span>Clean Energy.</span></h2>
                  <p className="section-text">GVR Solar Power Pvt Ltd was established in March 2013 in Vijayawada. We focus on making rooftop solar energy accessible and affordable for homes and businesses.</p>
                  <ul className="check-list">
                    <li><i className="fa-solid fa-circle-check"></i> Residential and commercial solutions</li>
                    <li><i className="fa-solid fa-circle-check"></i> Sustainable energy options</li>
                    <li><i className="fa-solid fa-circle-check"></i> Solar installation support</li>
                  </ul>
                  <button className="text-link" onClick={() => goTo("about")}>Discover our company →</button>
                </div>
              </div>
            </div>
          </section>

          <section className="services-section section-padding">
            <div className="container">
              <SectionHeading label="OUR SERVICES" title="Solar Solutions For Every Need." />
              <div className="row g-4 mt-3">
                {services.map(([icon, title, text]) => (
                  <div className="col-md-4" key={title}>
                    <div className="service-card">
                      <div className="service-icon"><i className={`fa-solid ${icon}`}></i></div>
                      <h3>{title}</h3><p>{text}</p>
                      <button onClick={() => goTo("contact")}>Know More →</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding">
            <div className="container">
              <SectionHeading label="OUR PROJECTS" title="Solar Installations That Make A Difference." />
              <div className="row g-4 mt-3">
                {projects.map((project) => (
                  <div className="col-md-4" key={project.name}>
                    <div className="project-card">
                      <img src={imageUrl(project.image, 700)} alt={project.name} />
                      <div><small>{project.type}</small><h3>{project.name}</h3></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-4"><button className="btn-primary-custom" onClick={() => goTo("projects")}>View Projects</button></div>
            </div>
          </section>

          <section className="cta-section">
            <div className="container cta-inner">
              <div><span className="section-label">TAKE THE FIRST STEP</span><h2>Ready to Go Solar?</h2><p>Let's find the right solar solution for your property.</p></div>
              <button className="btn-light-custom" onClick={() => goTo("contact")}>Request a Consultation →</button>
            </div>
          </section>
        </>
      )}

      {page === "about" && (
        <PageBanner title="About GVR Solar" subtitle="Our journey towards a brighter and more sustainable future." image={imageUrl("photo-1497435334941-8c899ee9e8e9")} >
          <div className="content-panel">
            <span className="section-label">OUR STORY</span>
            <h2 className="section-title">GVR Solar Power Pvt Ltd</h2>
            <p>Established in March 2013, GVR Solar Power Pvt Ltd is based in Vijayawada, Andhra Pradesh. Our focus is on affordable and sustainable rooftop solar power solutions.</p>
            <h3>Our mission</h3><p>To support the adoption of clean energy through suitable solar solutions for homes, businesses and industries.</p>
          </div>
        </PageBanner>
      )}

      {page === "services" && (
        <PageBanner title="Our Solar Services" subtitle="Solar energy solutions for different energy requirements.">
          <div className="row g-4">
            {services.map(([icon, title, text]) => <div className="col-md-4" key={title}><div className="service-card"><div className="service-icon"><i className={`fa-solid ${icon}`}></i></div><h3>{title}</h3><p>{text}</p><button onClick={() => goTo("contact")}>Enquire Now →</button></div></div>)}
          </div>
        </PageBanner>
      )}

      {page === "products" && (
        <PageBanner title="Products & Brands" subtitle="Explore solar equipment and components.">
          <div className="row g-4">
            {["Solar Panels", "Solar Inverters", "Solar Batteries", "Mounting Structures", "Solar Accessories"].map((name, i) => (
              <div className="col-md-4" key={name}><div className="service-card"><div className="service-icon"><i className={`fa-solid ${["fa-solar-panel","fa-plug","fa-car-battery","fa-screwdriver-wrench","fa-gears"][i]}`}></i></div><h3>{name}</h3><p>Contact our team to discuss product availability and suitable options.</p><button onClick={() => goTo("contact")}>Request Details →</button></div></div>
            ))}
          </div>
          <p className="section-text mt-4">Specific manufacturer brands and product specifications can be added after confirmation from GVR Solar.</p>
        </PageBanner>
      )}

      {page === "subsidy" && (
        <PageBanner title="Solar Subsidy Information" subtitle="Learn about government support for residential rooftop solar.">
          <div className="content-panel">
            <h2 className="section-title">PM Surya Ghar: Muft Bijli Yojana</h2>
            <p>The PM Surya Ghar scheme is a Government of India initiative supporting residential rooftop solar adoption through eligible subsidies.</p>
            <p>Subsidy eligibility, amount and application conditions depend on current government guidelines and the consumer's circumstances.</p>
            <a className="btn-primary-custom" href="https://pmsuryaghar.gov.in/" target="_blank" rel="noreferrer">Visit Official Scheme Website ↗</a>
            <p className="section-text mt-3">Please verify current eligibility and subsidy details on the official portal before applying.</p>
          </div>
        </PageBanner>
      )}

      {page === "projects" && (
        <PageBanner title="Our Projects" subtitle="Explore solar installation work and project highlights.">
          <div className="row g-4">{projects.map((p) => <div className="col-md-4" key={p.name}><div className="project-card"><img src={imageUrl(p.image)} alt={p.name}/><div><small>{p.type}</small><h3>{p.name}</h3></div></div></div>)}</div>
          <p className="section-text mt-4">These are illustrative demo entries. Replace them with verified GVR Solar project details and photographs.</p>
        </PageBanner>
      )}

      {page === "gallery" && (
        <PageBanner title="Project Gallery" subtitle="A visual look at solar energy and installations.">
          <div className="row g-3">{[...projects, ...projects].map((p, i) => <div className="col-md-4" key={i}><img className="gallery-image" src={imageUrl(p.image, 700)} alt="Solar gallery"/></div>)}</div>
          <p className="section-text mt-3">Demo images shown. Actual company installation photographs can be uploaded later.</p>
        </PageBanner>
      )}

      {page === "reviews" && (
        <PageBanner title="Customer Reviews" subtitle="Customer experiences and feedback.">
          <div className="content-panel"><h2 className="section-title">Your Experience Matters</h2><p>Customer testimonials will be published here after GVR Solar provides approved customer feedback and permissions.</p></div>
        </PageBanner>
      )}

      {page === "news" && (
        <PageBanner title="Media & News" subtitle="Updates from GVR Solar and the solar energy sector.">
          <div className="content-panel"><h2 className="section-title">Latest Updates</h2><p>Company announcements, project updates and solar energy news will appear here.</p></div>
        </PageBanner>
      )}

      {page === "contact" && (
        <PageBanner title="Contact GVR Solar" subtitle="Tell us about your solar energy requirements.">
          <div className="row g-5">
            <div className="col-lg-5 content-panel">
              <h2 className="section-title">Get in Touch</h2>
              <p><i className="fa-solid fa-phone text-success me-2"></i> +91 91771 27878</p>
              <p><i className="fa-solid fa-phone text-success me-2"></i> +91 93816 26842</p>
              <p><i className="fa-solid fa-envelope text-success me-2"></i> gvrsolar2013@gmail.com</p>
              <p><i className="fa-solid fa-location-dot text-success me-2"></i> Vijayawada, Andhra Pradesh</p>
            </div>
            <div className="col-lg-7">
              <form className="quote-form" onSubmit={(e) => { e.preventDefault(); setEnquirySent(true); }}>
                <h3>Request a Consultation</h3>
                <div className="row g-3">
                  <div className="col-md-6"><label>Name</label><input className="form-control" required placeholder="Your name"/></div>
                  <div className="col-md-6"><label>Phone</label><input className="form-control" required type="tel" placeholder="Phone number"/></div>
                  <div className="col-12"><label>Email</label><input className="form-control" type="email" placeholder="Email address"/></div>
                  <div className="col-12"><label>Interested In</label><select className="form-select"><option>Residential Solar</option><option>Commercial Solar</option><option>Industrial Solar</option><option>Product Enquiry</option></select></div>
                  <div className="col-12"><label>Message</label><textarea className="form-control" rows="4" placeholder="Your requirements"/></div>
                  <div className="col-12"><button className="btn-primary-custom w-100">Submit Enquiry</button></div>
                </div>
                {enquirySent && <p className="form-message">Demo enquiry submitted. Backend integration is pending.</p>}
              </form>
            </div>
          </div>
        </PageBanner>
      )}

      {page === "admin-login" && (
        <div className="admin-login-wrap">
          <form className="admin-login-card" onSubmit={(e) => {
            e.preventDefault();
            if (login.email === "admin@gvrsolar.in" && login.password === "GvrDemo@123") {
              setLoggedIn(true); goTo("admin");
            } else {
              alert("Invalid demo credentials");
            }
          }}>
            <div className="brand-icon mx-auto mb-3"><i className="fa-solid fa-sun"></i></div>
            <h2>GVR Solar Admin</h2>
            <p>Sign in to manage website content and stock.</p>
            <label>Email Address</label>
            <input className="form-control mb-3" type="email" required value={login.email} onChange={(e) => setLogin({...login, email:e.target.value})} placeholder="Admin email"/>
            <label>Password</label>
            <input className="form-control mb-3" type="password" required value={login.password} onChange={(e) => setLogin({...login, password:e.target.value})} placeholder="Password"/>
            <button className="btn-primary-custom w-100">Login to Dashboard</button>
            <small className="demo-hint">Demo only: admin@gvrsolar.in / GvrDemo@123</small>
            <button type="button" className="text-link mt-3" onClick={() => goTo("home")}>← Back to website</button>
          </form>
        </div>
      )}

      {page === "admin" && loggedIn && (
        <div className="admin-area">
          <div className="container">
            <div className="admin-header">
              <div><span className="section-label">GVR SOLAR MANAGEMENT</span><h1>Admin Dashboard</h1><p>Manage your products and stock inventory.</p></div>
              <button className="btn-outline-dark" onClick={() => {setLoggedIn(false); goTo("home");}}>Logout</button>
            </div>

            <div className="row g-3 mb-4">
              <StatCard title="Product Types" value={products.length} icon="fa-box"/>
              <StatCard title="Total Stock Units" value={totalStock} icon="fa-cubes"/>
              <StatCard title="Low Stock Items" value={lowStock} icon="fa-triangle-exclamation"/>
            </div>

            <div className="admin-panel">
              <h3>{editingId ? "Edit Product" : "Add New Product"}</h3>
              <form onSubmit={addProduct} className="row g-3">
                <div className="col-md-4"><label>Product Name</label><input className="form-control" required value={newProduct.name} onChange={(e) => setNewProduct({...newProduct,name:e.target.value})} placeholder="Product name"/></div>
                <div className="col-md-3"><label>Category</label><select className="form-select" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct,category:e.target.value})}><option>Solar Panel</option><option>Inverter</option><option>Battery</option><option>Accessories</option></select></div>
                <div className="col-md-2"><label>Quantity</label><input className="form-control" type="number" min="0" required value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct,stock:e.target.value})}/></div>
                <div className="col-md-3"><label>Unit Price (₹)</label><input className="form-control" type="number" min="0" required value={newProduct.price} onChange={(e) => setNewProduct({...newProduct,price:e.target.value})}/></div>
                <div className="col-12 d-flex gap-2"><button className="btn-primary-custom">{editingId ? "Update Product" : "Add Product"}</button>{editingId && <button type="button" className="btn-outline-dark" onClick={() => {setEditingId(null);setNewProduct({name:"",category:"Solar Panel",stock:"",price:""});}}>Cancel</button>}</div>
              </form>
            </div>

            <div className="admin-panel mt-4">
              <h3>Stock Inventory</h3>
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead><tr><th>Product</th><th>Category</th><th>Quantity</th><th>Unit Price</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {products.map((p) => <tr key={p.id}>
                      <td><strong>{p.name}</strong></td><td>{p.category}</td><td>{p.stock}</td><td>₹{p.price.toLocaleString("en-IN")}</td>
                      <td><span className={`stock-status ${p.stock < 10 ? "low" : "available"}`}>{p.stock < 10 ? "Low Stock" : "Available"}</span></td>
                      <td><button className="action-btn" onClick={() => editProduct(p)} title="Edit"><i className="fa-solid fa-pen"></i></button><button className="action-btn delete" onClick={() => deleteProduct(p.id)} title="Delete"><i className="fa-solid fa-trash"></i></button></td>
                    </tr>)}
                  </tbody>
                </table>
                {products.length === 0 && <p>No products added yet.</p>}
              </div>
            </div>
            <p className="demo-hint mt-3">Demo dashboard: changes are stored only in browser memory and will reset on refresh. Backend and database integration are not connected.</p>
          </div>
        </div>
      )}

      {page === "admin" && !loggedIn && (
        <div className="content-panel text-center section-padding">
          <h2>Please login first</h2><button className="btn-primary-custom" onClick={() => goTo("admin-login")}>Admin Login</button>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-inner">
          <div><strong className="footer-brand">GVR SOLAR</strong><p>Powering a brighter and sustainable future.</p></div>
          <div className="footer-links">
            {navItems.map(([label, value]) => <button key={value} onClick={() => goTo(value)}>{label}</button>)}
            <button onClick={() => goTo("reviews")}>Reviews</button>
            <button onClick={() => goTo("news")}>News</button>
          </div>
        </div>
        <div className="container copyright">© {new Date().getFullYear()} GVR Solar Power Pvt Ltd. All rights reserved.</div>
      </footer>

      <a className="whatsapp-float" href="https://wa.me/919177127878" target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <i className="fa-brands fa-whatsapp"></i>
      </a>
    </>
  );
}

function SectionHeading({ label, title }) {
  return <div className="section-heading text-center"><span className="section-label">{label}</span><h2 className="section-title">{title}</h2></div>;
}

function PageBanner({ title, subtitle, image, children }) {
  return <>
    <section className="page-banner" style={image ? {backgroundImage:`linear-gradient(90deg,#092e20e8,#092e2070),url(${image})`} : {}}>
      <div className="container"><h1>{title}</h1><p>{subtitle}</p></div>
    </section>
    <section className="section-padding"><div className="container">{children}</div></section>
  </>;
}

function StatCard({ title, value, icon }) {
  return <div className="col-md-4"><div className="stat-card"><i className={`fa-solid ${icon}`}></i><div><small>{title}</small><strong>{value}</strong></div></div></div>;
}

export default App;
