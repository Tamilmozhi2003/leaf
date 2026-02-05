import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image17 from '../assets/images/cont.jpg';



function Contact()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor:'green' }}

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
      GREEN LEAF PLANT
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
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/products" className="nav-link text-black d-flex align-items-center">Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
        </li>
        <li className="nav-item mx-2">
                          <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
        </li>
         <li className="nav-item mx-2">
                          <Link to="/Offers" className="nav-link text-black d-flex align-items-center">Offers</Link>
                 </li>
        </ul>
    </div>
  </div>
</nav>
<h1 className= "text-center">Contact</h1>
<p className= "text-center text-primary fw-bold">Need help with choosing the right plants or tracking your order?  
  Contact Green Leaves Plant Shop anytime. Our friendly team is happy to guide you.  
  Visit our store or send us a message – let’s grow green together 🌿
For any orders, feedback, or suggestions, feel free to contact us.</p>
<div className=" mt-3 mb-3 ">
      <img src={image17} className="d-block w-100" alt="plant"/>
    </div>

<section class="py-5 bg-light">
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-lg-6 col-md-8">

        <h2 class="text-center mb-4"> Get in Touch</h2>
        <p class="text-center text-muted mb-4">
        </p>

        <form>
        
          <div class="mb-3">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-control" placeholder="Enter your name" required/>
          </div>


          <div class="mb-3">
            <label class="form-label">Phone Number</label>
            <input type="tel" class="form-control" placeholder="Enter your phone number"/>
          </div>


          <div class="mb-3">
            <label class="form-label">Subject</label>
            <select class="form-select">
              <option selected>Choose a your plant</option>
              <option>rose plant</option>
              <option>bamboo plant</option>
              <option>money plant</option>
              <option>others</option>
            </select>
          </div>

    
          <div class="mb-3">
            <label class="form-label">Message</label>
            <textarea class="form-control" rows="4" placeholder="Write your message here..."></textarea>
          </div>

        
          <div class="text-center">
            <button type="submit" class="btn btn-dark px-5">
              Send Message
            </button>
          </div>
        </form>

      </div>
    </div>
  </div>

 </section>

<div class="container my-5">
  <h2 class="text-center mb-4">Why Contact Us? 🌿</h2>
  <div class="row text-center">

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="card p-3 h-100 card border-success">
        <h5>🌿 Plant Care Tips</h5>
        <p>Get easy tips for watering, sunlight, and plant health.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="card p-3 h-100 card border-success">
        <h5>📦 Order Support</h5>
        <p>Help with orders, delivery, or damaged plants.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="card p-3 h-100 card border-success">
        <h5>🏢 Corporate Orders</h5>
        <p>Office plants & bulk orders for events.</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="card p-3 h-100 card border-success">
        <h5>🎁 Gift Plants</h5>
        <p>Perfect plant gifts for special occasions.</p>
      </div>
    </div>

  </div>
</div>




<footer className="footer">
    <div className="footer-container">

        <div className="footer-col">
            <h4>About us</h4>
            <p>Green Leaves Plant Shop offers fresh and healthy plants for your home and garden.
            </p>
        </div>

        <div className="footer-col">
            <h4>Quick lines</h4>
            <ul>
                <li><a href="#">Home </a></li>
                <li><a href="#">Product</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">contact</a></li>
                <li><a href="#">offers </a></li>
    
            </ul>
        </div>
        <div className="footer-col">
            <h4>Explore</h4>
            
                <p>Indoor Plants</p>
                <p>Outdoor Plants</p>
                <p>Flower Plants</p>
                <p>Medicinal Plants</p>
            
            
        </div>

        <div className="footer-col">
            <h4>Contact</h4>
              <p>chennai</p>
              <p>+91 98765 43210</p>
              <p>freshjuice@gmail.com</p>
              
        </div>

    </div>
</footer>
</>
);
}
export default Contact;
