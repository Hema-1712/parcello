import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Accordion, Card, Button } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Signin() {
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

  
    
       <section className="py-5 bg-white" id="help-support">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Help & Support</h2>
          <p className="text-muted">
            Need assistance? Browse our FAQs or reach out — we’re here to help.
          </p>
        </div>

        <Row className="g-4">
          {/* ===== FAQ Section ===== */}
          <Col md={7}>
            <h5 className="fw-bold mb-3 text-primary">Frequently Asked Questions</h5>
            <Accordion defaultActiveKey="0" flush>
              <Accordion.Item eventKey="0">
                <Accordion.Header>How can I track my parcel?</Accordion.Header>
                <Accordion.Body>
                  You can track your shipment anytime using your tracking ID on
                  our website or app. Simply enter the tracking number in the
                  "Track Parcel" section, and you’ll see real-time updates on
                  your delivery.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>What should I do if my parcel is delayed?</Accordion.Header>
                <Accordion.Body>
                  If your delivery is delayed, please check your tracking
                  information for updates. If it exceeds the estimated delivery
                  time, contact our support team — we’ll investigate and provide
                  a resolution as soon as possible.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>How do I schedule a pickup?</Accordion.Header>
                <Accordion.Body>
                  You can schedule a pickup directly through your Parcello
                  account. Select your preferred pickup time, address, and
                  package details — our courier will handle the rest.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>What items cannot be shipped?</Accordion.Header>
                <Accordion.Body>
                  Parcello prohibits shipping of hazardous materials, illegal
                  goods, perishable food, and fragile items without proper
                  packaging. Refer to our full policy in the “Shipping
                  Guidelines” section.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4">
                <Accordion.Header>How do I contact customer support?</Accordion.Header>
                <Accordion.Body>
                  You can reach us anytime via email at{" "}
                  <a href="mailto:support@parcello.com">support@parcello.com</a>{" "}
                  or through the contact form on our website. Our team typically
                  replies within 24 hours.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>

          {/* ===== Support Contact Section ===== */}
          <Col md={5}>
            <Card className="border-0 shadow-sm h-100">
              <Card.Body>
                <h5 className="fw-bold mb-4 text-primary">Still Need Help?</h5>

                <div className="d-flex align-items-start mb-3">
                  <i className="bi bi-envelope-fill fs-4 text-primary me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-0">Email Us</h6>
                    <p className="text-muted mb-0">support@parcello.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-3">
                  <i className="bi bi-telephone-fill fs-4 text-primary me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-0">Call Us</h6>
                    <p className="text-muted mb-0">+1 (800) 555-0123</p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-4">
                  <i className="bi bi-chat-dots-fill fs-4 text-primary me-3"></i>
                  <div>
                    <h6 className="fw-bold mb-0">Live Chat</h6>
                    <p className="text-muted mb-0">
                      Chat with one of our support specialists 24/7.
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <Button variant="primary" size="lg">
                    Start Live Chat
                  </Button>
                </div>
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
  
  export default Signin;
  