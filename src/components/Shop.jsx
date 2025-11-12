import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Form,Alert } from "react-bootstrap";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


const [formData, setFormData] = useState({
    senderName: "",
    senderEmail: "",
    senderPhone: "",
    pickupAddress: "",
    recipientName: "",
    recipientPhone: "",
    deliveryAddress: "",
    packageWeight: "",
    packageType: "",
    deliveryOption: "",
    additionalNotes: "",
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Basic validation
    if (!formData.senderName || !formData.recipientName || !formData.deliveryAddress) {
      setError("Please fill in all required fields.");
      return;
    }

    // Here you would normally send the form data to your backend API
    console.log("Shipping Request Submitted:", formData);
    setSuccess(true);

    // Reset form
    setFormData({
      senderName: "",
      senderEmail: "",
      senderPhone: "",
      pickupAddress: "",
      recipientName: "",
      recipientPhone: "",
      deliveryAddress: "",
      packageWeight: "",
      packageType: "",
      deliveryOption: "",
      additionalNotes: "",
    });
  };

  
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

  {/* ===== Hero Section ===== */}
        <section className="bg-warning mt-5 text-white text-center py-5">
          <Container>
            <h1 className="display-5 fw-bold mb-3">Delivering Simplicity, Speed & Trust</h1>
            <p className="lead mb-4">
              Parcello makes shipping effortless — from same-day delivery to global logistics. Fast, reliable, and transparent.
            </p>
            <div>
              <Button variant="light" size="lg" className="me-3">
                Track Your Parcel
              </Button>
              <Button variant="outline-light" size="lg">
                Get Started
              </Button>
            </div>
          </Container>
        </section>


    <section className="py-5 bg-white" id="pricing">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Pricing Plans</h2>
          <p className="text-muted">
            Flexible and transparent pricing to suit your delivery needs — from individuals to enterprises.
          </p>
        </div>

        <Row className="g-4 justify-content-center">
          {/* ===== Basic Plan ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center">
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-3">Basic</h5>
                <h2 className="fw-bold text-primary mb-3">$9<span className="fs-6 text-muted">/shipment</span></h2>
                <p className="text-muted mb-4">
                  Ideal for small packages or one-time deliveries within your city.
                </p>
                <ul className="list-unstyled text-muted mb-4">
                  <li>✔ Local delivery up to 50km</li>
                  <li>✔ Real-time tracking</li>
                  <li>✔ 24/7 customer support</li>
                  <li>✖ Insurance coverage</li>
                </ul>
                <Button variant="outline-primary" size="lg">Choose Plan</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Express Plan ===== */}
          <Col md={4}>
            <Card className="border-primary shadow-lg h-100 text-center bg-light">
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-3 text-primary">Express</h5>
                <h2 className="fw-bold text-primary mb-3">$19<span className="fs-6 text-muted">/shipment</span></h2>
                <p className="text-muted mb-4">
                  Perfect for fast deliveries and online sellers needing reliability and speed.
                </p>
                <ul className="list-unstyled text-muted mb-4">
                  <li>✔ Nationwide delivery</li>
                  <li>✔ Live GPS tracking</li>
                  <li>✔ Insurance coverage up to $500</li>
                  <li>✔ Priority support</li>
                </ul>
                <Button variant="primary" size="lg">Most Popular</Button>
              </Card.Body>
            </Card>
          </Col>

          {/* ===== Business Plan ===== */}
          <Col md={4}>
            <Card className="border-0 shadow-sm h-100 text-center">
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-3">Business</h5>
                <h2 className="fw-bold text-primary mb-3">$49<span className="fs-6 text-muted">/month</span></h2>
                <p className="text-muted mb-4">
                  Designed for e-commerce and corporate clients with high delivery volumes.
                </p>
                <ul className="list-unstyled text-muted mb-4">
                  <li>✔ Unlimited monthly shipments</li>
                  <li>✔ Advanced analytics dashboard</li>
                  <li>✔ Dedicated account manager</li>
                  <li>✔ API & integrations</li>
                </ul>
                <Button variant="outline-primary" size="lg">Choose Plan</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
 <section className="py-5 bg-light" id="shipping-form">
      <Container>
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Ship a Parcel</h2>
          <p className="text-muted">Fill out the form below to schedule your shipment with Parcello.</p>
        </div>

        <Row className="justify-content-center">
          <Col md={10}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                {success && <Alert variant="success">Your shipment request has been submitted!</Alert>}
                {error && <Alert variant="danger">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <h5 className="mb-3 text-primary">Sender Details</h5>
                  <Row className="g-3">
                    <Col md={4}>
                      <Form.Group controlId="senderName">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="senderName"
                          value={formData.senderName}
                          onChange={handleChange}
                          placeholder="Sender Name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="senderEmail">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="senderEmail"
                          value={formData.senderEmail}
                          onChange={handleChange}
                          placeholder="Email"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="senderPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="text"
                          name="senderPhone"
                          value={formData.senderPhone}
                          onChange={handleChange}
                          placeholder="Phone Number"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group controlId="pickupAddress" className="my-3">
                    <Form.Label>Pickup Address</Form.Label>
                    <Form.Control
                      type="text"
                      name="pickupAddress"
                      value={formData.pickupAddress}
                      onChange={handleChange}
                      placeholder="Sender's pickup address"
                    />
                  </Form.Group>

                  <h5 className="mb-3 mt-4 text-primary">Recipient Details</h5>
                  <Row className="g-3">
                    <Col md={4}>
                      <Form.Group controlId="recipientName">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="recipientName"
                          value={formData.recipientName}
                          onChange={handleChange}
                          placeholder="Recipient Name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="recipientPhone">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="text"
                          name="recipientPhone"
                          value={formData.recipientPhone}
                          onChange={handleChange}
                          placeholder="Recipient Phone"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="deliveryAddress">
                        <Form.Label>Delivery Address *</Form.Label>
                        <Form.Control
                          type="text"
                          name="deliveryAddress"
                          value={formData.deliveryAddress}
                          onChange={handleChange}
                          placeholder="Delivery Address"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <h5 className="mb-3 mt-4 text-primary">Package Details</h5>
                  <Row className="g-3">
                    <Col md={4}>
                      <Form.Group controlId="packageWeight">
                        <Form.Label>Weight (kg)</Form.Label>
                        <Form.Control
                          type="number"
                          name="packageWeight"
                          value={formData.packageWeight}
                          onChange={handleChange}
                          placeholder="e.g. 2.5"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="packageType">
                        <Form.Label>Package Type</Form.Label>
                        <Form.Select
                          name="packageType"
                          value={formData.packageType}
                          onChange={handleChange}
                        >
                          <option value="">Select type</option>
                          <option value="document">Document</option>
                          <option value="parcel">Parcel</option>
                          <option value="fragile">Fragile</option>
                          <option value="other">Other</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group controlId="deliveryOption">
                        <Form.Label>Delivery Option</Form.Label>
                        <Form.Select
                          name="deliveryOption"
                          value={formData.deliveryOption}
                          onChange={handleChange}
                        >
                          <option value="">Select option</option>
                          <option value="standard">Standard</option>
                          <option value="express">Express</option>
                          <option value="overnight">Overnight</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group controlId="additionalNotes" className="my-3">
                    <Form.Label>Additional Notes</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="additionalNotes"
                      rows={3}
                      value={formData.additionalNotes}
                      onChange={handleChange}
                      placeholder="Any special instructions?"
                    />
                  </Form.Group>

                  <div className="text-center mt-4">
                    <Button type="submit" variant="primary" size="lg">
                      Submit Shipping Request
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
 

        {/* ===== CTA Section ===== */}
        <div className="text-center mt-5">
          <h3 className="fw-bold text-primary mb-3">Need a Custom Solution?</h3>
          <p className="text-muted mb-4">
            Contact our sales team to design a shipping plan tailored for your business.
          </p>
          <Link to ='/contact' className='btn btn-dark'>Contact Sales</Link>
        </div>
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
  
  export default Shop;
  