import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import aimage from '../assets/images/a.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  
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



    <section className="py-5 bg-light" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h2 className="fw-bold mb-3 text-primary">About Parcello</h2>
                <p className="text-muted mb-3">
                  At <strong>Parcello</strong>, we believe shipping should be
                  simple, fast, and worry-free. We’re a modern logistics platform
                  built to make sending and receiving parcels effortless —
                  whether you’re a small business owner, an online retailer, or
                  just sending something special to someone you care about.
                </p>
                <p className="text-muted mb-3">
                  From instant pickups and real-time tracking to reliable global
                  delivery, we’re redefining what it means to ship with
                  confidence. Our technology connects people, products, and
                  places with seamless precision — turning what used to be a
                  hassle into a smooth experience.
                </p>
                <p className="text-muted mb-4">
                  Every parcel tells a story, and at <strong>Parcello</strong>,
                  we make sure it gets there safely and on time. With innovation,
                  transparency, and care at the heart of everything we do,
                  we’re here to move what matters — one delivery at a time.
                </p>
                <Button variant="primary" size="lg">
                  Learn More
                </Button>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <img
              src={aimage}
              alt="Parcello delivery illustration"
              className="img-fluid rounded shadow-sm"
            />
          </Col>
        </Row>
      </Container>
    </section>
 

    <section className="py-5 bg-white" id="mission">
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold text-primary">Our Mission & Values</h2>
            <p className="text-muted">
              Driving innovation, reliability, and trust in every delivery.
            </p>
          </div>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <div className="text-center mb-3">
                    <i className="bi bi-lightning-charge text-primary fs-1"></i>
                  </div>
                  <h5 className="fw-bold text-center mb-3">Speed & Efficiency</h5>
                  <p className="text-muted text-center">
                    We prioritize fast, efficient, and reliable delivery for every
                    shipment — ensuring your parcels arrive right on time.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <div className="text-center mb-3">
                    <i className="bi bi-shield-check text-primary fs-1"></i>
                  </div>
                  <h5 className="fw-bold text-center mb-3">Trust & Transparency</h5>
                  <p className="text-muted text-center">
                    Our customers deserve complete peace of mind — that’s why
                    we offer real-time tracking and clear communication at every step.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <div className="text-center mb-3">
                    <i className="bi bi-globe text-primary fs-1"></i>
                  </div>
                  <h5 className="fw-bold text-center mb-3">Global Reach</h5>
                  <p className="text-muted text-center">
                    Parcello connects people and businesses worldwide with
                    technology-driven logistics designed for a global economy.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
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
  
  export default About;
  