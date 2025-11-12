import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import icon1 from '../assets/images/p.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Ser() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


  const jobs = [
    {
      title: "Delivery Executive",
      location: "Multiple Locations",
      type: "Full-Time",
      description:
        "Ensure timely and safe parcel delivery while providing excellent customer service. Vehicle and license required.",
    },
    {
      title: "Customer Support Associate",
      location: "Remote / Hybrid",
      type: "Full-Time",
      description:
        "Assist customers with tracking, issues, and service inquiries via chat, phone, and email. Strong communication skills needed.",
    },
    {
      title: "Logistics Coordinator",
      location: "Mumbai, India",
      type: "Full-Time",
      description:
        "Plan, track, and optimize delivery routes while ensuring efficiency and accuracy in shipments.",
    },
    {
      title: "Software Engineer – React / Node.js",
      location: "Remote",
      type: "Full-Time",
      description:
        "Develop and maintain Parcello’s web platform, tracking systems, and API integrations. Experience with React preferred.",
    },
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

  


      <section className="py-5 bg-warning mt-5 text-white text-center">
        <Container>
          <h1 className="fw-bold mb-3">Our Services</h1>
          <p className="lead mb-0">
            From local deliveries to global logistics — Parcello moves what matters, fast and safely.
          </p>
        </Container>
      </section>

      {/* ======= Services Section ======= */}
      <section className="py-5 bg-light" id="services">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary">What We Offer</h2>
            <p className="text-muted">
              Parcello provides a complete range of shipping and logistics services designed for businesses and individuals alike.
            </p>
          </div>

          <Row className="g-4">
            {/* ===== Service 1 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-truck fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">Express Delivery</h5>
                  <p className="text-muted">
                    Need it there fast? Our express delivery service ensures same-day or next-day delivery within your city or region.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* ===== Service 2 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-globe2 fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">International Shipping</h5>
                  <p className="text-muted">
                    Parcello connects you to the world with reliable global shipping to over 200 countries — safely and efficiently.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* ===== Service 3 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-box-seam fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">E-Commerce Fulfillment</h5>
                  <p className="text-muted">
                    We handle storage, packing, and delivery for your online store, integrating seamlessly with major e-commerce platforms.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* ===== Service 4 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-map fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">Real-Time Tracking</h5>
                  <p className="text-muted">
                    Stay informed at every step — Parcello’s tracking system gives you live updates and delivery notifications instantly.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* ===== Service 5 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-shield-check fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">Secure Packaging</h5>
                  <p className="text-muted">
                    We ensure every parcel is carefully packed and handled with industry-standard safety to prevent any damage in transit.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            {/* ===== Service 6 ===== */}
            <Col md={4}>
              <Card className="border-0 shadow-sm h-100 text-center">
                <Card.Body>
                  <i className="bi bi-headset fs-1 text-primary mb-3"></i>
                  <h5 className="fw-bold mb-3">24/7 Customer Support</h5>
                  <p className="text-muted">
                    Our friendly support team is available around the clock to assist you with deliveries, tracking, and service inquiries.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

  

    <section className="py-5 bg-light">
      <Container>
        {/* ===== Header ===== */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Join the Parcello Team</h2>
          <p className="text-muted lead">
            At Parcello, we’re more than logistics — we’re a team that moves the world forward.
            Join a fast-growing company that values innovation, reliability, and teamwork.
          </p>
        </div>

        {/* ===== Culture Section ===== */}
        <Row className="align-items-center mb-5">
          <Col md={6}>
            <img
              src={icon1}
              alt="Team working"
              className="img-fluid rounded-3 shadow-sm"
            />
          </Col>
          <Col md={6}>
            <h4 className="fw-bold mb-3 text-primary">Life at Parcello</h4>
            <p>
              We believe in delivering excellence — not just for our customers, but for our people.
              Parcello offers a dynamic, inclusive environment where every team member is empowered to grow.
            </p>
            <ul className='list-unstyled'>
              <li>💼 Career growth opportunities</li>
              <li>🌍 Global exposure</li>
              <li>🕒 Flexible work culture</li>
              <li>🤝 Collaborative team spirit</li>
            </ul>
          </Col>
        </Row>

        {/* ===== Open Positions ===== */}
        <div className="text-center mb-4">
          <h3 className="fw-bold text-primary">Current Openings</h3>
          <p className="text-muted">Explore our latest job opportunities and apply today.</p>
        </div>

        <Row className="g-4">
          {jobs.map((job, index) => (
            <Col md={6} key={index}>
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <h5 className="fw-bold text-dark">{job.title}</h5>
                  <p className="text-muted mb-1">
                    <i className="bi bi-geo-alt text-primary me-2"></i>
                    {job.location}
                  </p>
                  <p className="text-muted mb-3">
                    <i className="bi bi-clock text-primary me-2"></i>
                    {job.type}
                  </p>
                  <p>{job.description}</p>
                  <Button variant="primary" className="mt-2">
                    Apply Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* ===== Call to Action ===== */}
        <div className="text-center mt-5">
          <h4 className="fw-bold text-dark">Didn’t find the right role?</h4>
          <p className="text-muted">
            We’re always looking for talented individuals. Send us your resume and we’ll get in touch when a matching role opens.
          </p>
          <Button variant="outline-primary" size="lg">
            Submit Resume
          </Button>
        </div>
      </Container>
    </section>
 

   
      {/* ======= CTA Section ======= */}
      <section className="py-5 bg-white text-center">
        <Container>
          <h2 className="fw-bold text-primary mb-3">Ready to Ship with Parcello?</h2>
          <p className="text-muted mb-4">
            Join thousands of satisfied customers who trust Parcello for fast, safe, and reliable deliveries.
          </p>
          <Button variant="primary" size="lg">
            Get Started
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
  
  export default Ser;
  