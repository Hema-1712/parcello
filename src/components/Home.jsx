import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Form, Button, Alert, Spinner, ProgressBar } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../assets/images/m1.webp';
import img2 from '../assets/images/m2.webp';
import img3 from '../assets/images/m3.webp';
import pic1 from '../assets/images/b1.png';
import pic2 from '../assets/images/b2.png';
import pic3 from '../assets/images/b3.webp';
import pic4 from '../assets/images/b4.png';
import pic5 from '../assets/images/b5.png';
import pic6 from '../assets/images/b6.png';
import pic7 from '../assets/images/b7.png';
import pic8 from '../assets/images/b8.png';
import pic9 from '../assets/images/b9.png';
import pic10 from '../assets/images/b10.png';
import pic11 from '../assets/images/b11.png';
import pic12 from '../assets/images/b12.png';
import pic13 from '../assets/images/b13.png';
import pic14 from '../assets/images/b14.png';
import pic15 from '../assets/images/b15.png';

function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Simulate tracking data (you can replace this with a real API call)
  const dummyTrackingData = {
    "PARC12345": {
      status: "In Transit",
      progress: 65,
      lastUpdate: "11 Nov 2025, 3:15 PM",
      location: "Sorting Facility - New York, NY",
      estimatedDelivery: "13 Nov 2025"
    },
    "PARC67890": {
      status: "Delivered",
      progress: 100,
      lastUpdate: "10 Nov 2025, 11:30 AM",
      location: "Delivered - San Francisco, CA",
      estimatedDelivery: "10 Nov 2025"
    },
  };

  const handleTrack = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setLoading(false);
      if (dummyTrackingData[trackingId]) {
        setResult(dummyTrackingData[trackingId]);
      } else {
        setError("Tracking ID not found. Please check your order number and try again.");
      }
    }, 1500);
  };

  const stats = [
{ id: 1, icon: '📦', value: '2 million+', label: 'Shipments/Day' },
{ id: 2, icon: '🏢', value: '260+', label: 'Hubs' },
{ id: 3, icon: '📮', value: '4,500+', label: 'Service Centres' },
{ id: 4, icon: '🌍', value: '19,000+', label: 'Pin Codes' },
{ id: 5, icon: '🏬', value: '40+ Cities', label: 'Warehouses' },
{ id: 6, icon: '📈', value: '35K+', label: 'Businesses Served Since Inception' },
{ id: 7, icon: '📦', value: '2Bn+', label: 'Parcels Shipped Since Inception' },
];


   const brands = [
{ id: 1, name: 'QuickShift', logo: pic1 },
{ id: 2, name: 'Wanderlooms', logo: pic2 },
{ id: 3, name: 'FirstCry', logo: pic3 },
{ id: 4, name: 'Nykaa', logo: pic4 },
{ id: 5, name: 'Samsung', logo: pic5 },
{ id: 6, name: 'MCaffeine', logo: pic6 },
{ id: 7, name: 'Lenskart', logo: pic7 },
{ id: 8, name: 'Urbanic', logo: pic8 },
{ id: 9, name: 'Incubate', logo: pic9 },
{ id: 10, name: 'More', logo: pic10 },
{ id: 11, name: 'Prozoo', logo: pic11 },
{ id: 12, name: 'Pilgrim', logo: pic12 },
{ id: 13, name: 'Mamaearth', logo: pic13 },
{ id: 14, name: 'CityMall', logo: pic14},
{ id: 15, name: 'Naaptol', logo: pic15 }
];

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'BLACK' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        PARCELLO
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Solution</Link>
        </li>
         <li className="nav-item mx-2">
          <Link to="/ser" className="nav-link text-white d-flex align-items-center">Our Services</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>


 <div id="carouselExampleIndicators" className="carousel slide mt-4" data-bs-ride="false">

      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
        <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>

      </div>

      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src={img1} className="d-block w-100 img-fluid" alt="Slide 1" />
        </div>

        <div className="carousel-item">
          <img src={img2} className="d-block w-100 img-fluid" alt="Slide 2" />
        </div>

        <div className="carousel-item">
          <img src={img3} className="d-block w-100 img-fluid" alt="Slide 3" />
        </div>
        
        
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
      </button>
    </div>
    
    <section className="py-5 bg-white" id="why-choose-us">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Why Choose Parcello?</h2>
          <p className="text-muted">
            We’re not just another delivery company — we’re your logistics partner, built for speed, reliability, and transparency.
          </p>
        </div>

        <Row className="g-4">
          {/* ===== Feature 1 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-truck fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">Fast & Reliable Delivery</h5>
                <p className="text-muted">
                  We ensure your parcels arrive on time, every time — with same-day and next-day delivery options available.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Feature 2 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-globe2 fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">Global Shipping Network</h5>
                <p className="text-muted">
                  Ship anywhere, anytime — Parcello connects you to over 200 countries with trusted international partners.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Feature 3 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-geo-alt fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">Real-Time Tracking</h5>
                <p className="text-muted">
                  Track every step of your parcel’s journey with instant updates and detailed delivery information.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Feature 4 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-shield-check fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">Safe & Secure Handling</h5>
                <p className="text-muted">
                  From packaging to delivery, we handle every parcel with care and advanced security measures.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Feature 5 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-headset fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">24/7 Customer Support</h5>
                <p className="text-muted">
                  Our friendly support team is available around the clock to help you with deliveries, tracking, and logistics.
                </p>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Feature 6 ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center p-3">
              <i className="bi bi-box-seam fs-1 text-primary mb-3"></i>
              <Card.Body>
                <h5 className="fw-bold mb-2">Affordable Pricing</h5>
                <p className="text-muted">
                  Get premium logistics service without breaking your budget. Transparent rates, no hidden fees.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
 

      

    
     
    

      {/* ===== Tracking Form Section ===== */}
      <section className="py-5 bg-light">
        <Container>
          <Row className="justify-content-center">
            <Col md={8} lg={6}>
              <Card className="shadow-sm border-0">
                <Card.Body className="p-4">
                  <h4 className="fw-bold text-center text-primary mb-4">Track by Order ID</h4>

                  <Form onSubmit={handleTrack}>
                    <Form.Group controlId="trackingId" className="mb-3">
                      <Form.Label>Enter Tracking Number</Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="e.g. PARC12345"
                        value={trackingId}
                        onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                        required
                      />
                    </Form.Group>

                    <div className="text-center">
                      <Button type="submit" variant="primary" size="lg" disabled={loading}>
                        {loading ? (
                          <>
                            <Spinner animation="border" size="sm" className="me-2" />
                            Tracking...
                          </>
                        ) : (
                          "Track Parcel"
                        )}
                      </Button>
                    </div>
                  </Form>

                  {error && (
                    <Alert variant="danger" className="mt-4 text-center">
                      {error}
                    </Alert>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* ===== Tracking Result ===== */}
          {result && (
            <Row className="justify-content-center mt-5">
              <Col md={8} lg={6}>
                <Card className="shadow border-0">
                  <Card.Body className="p-4">
                    <h5 className="fw-bold text-primary mb-3">Tracking Details</h5>
                    <p><strong>Status:</strong> {result.status}</p>
                    <p><strong>Last Update:</strong> {result.lastUpdate}</p>
                    <p><strong>Current Location:</strong> {result.location}</p>
                    <p><strong>Estimated Delivery:</strong> {result.estimatedDelivery}</p>

                    <ProgressBar
                      now={result.progress}
                      label={`${result.progress}%`}
                      className="mt-3"
                      variant={result.progress === 100 ? "success" : "info"}
                    />
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}
        </Container>
      </section>
 


<div className="container text-center py-5">
<h3 className="fw-bold mb-4">We are the first preference of leading global brands</h3>
<div className="row g-3 justify-content-center">
{brands.map((brand) => (
<div key={brand.id} className="col-6 col-sm-4 col-md-3 col-lg-2">
<div className="card border-0 shadow-sm p-3 h-100 brand-card">
<img
src={brand.logo}
alt={brand.name}
className="img-fluid mx-auto d-block"
style={{ maxHeight: '60px', objectFit: 'contain' }}
/>
</div>
</div>
))}
</div>


<style>{`
.brand-card { border-radius: 10px; transition: transform 0.3s ease; }
.brand-card:hover { transform: translateY(-5px); }
`}</style>
</div>


    <div className="container py-5">
<div className="row g-4 text-center">
{stats.map((item) => (
<div key={item.id} className="col-6 col-md-4 col-lg-2">
<div className="card border-0 shadow-sm p-3 h-100">
<div className="fs-1 mb-3">{item.icon}</div>
<h5 className="fw-bold mb-1">{item.value}</h5>
<p className="text-muted small mb-0">{item.label}</p>
</div>
</div>
))}
</div>
</div>
       {/* ===== CTA Section ===== */}
      <section className="py-5 bg-warning mb-4 text-white text-center">
        <Container>
          <h2 className="fw-bold mb-3">Ready to Ship with Parcello?</h2>
          <p className="lead mb-4">
            Join thousands of customers who trust us for reliable and efficient delivery.
          </p>
          <Button variant="light" size="lg">
            Get Started Today
          </Button>
        </Container>
      </section>
    
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               PARCELLO
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Solutions</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> PARCELLO &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Home;
  