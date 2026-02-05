import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/product1.jpg';
import image2 from '../assets/images/product2.jpg';
import image3 from '../assets/images/product3.jpg';



function Offers()
{
    return(
<>
         <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'green' }}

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
<div class="container my-5">
  <h2 class="text-center mb-4">Today’s Special Offers 🎉</h2>
  <div class="row text-center">

    <div class="col-md-4 mb-3">
      <div class="card border-success h-100">
        <div class="card-body">
          <h5 class="card-title">Indoor Plants</h5>
          <p class="card-text">Get 20% OFF on all indoor plants today!</p>
          <span class="badge bg-success">Today Only</span>
        </div>
      </div>
    </div>

    <div class="col-md-4 mb-3">
      <div class="card border-success h-100">
        <div class="card-body">
          <h5 class="card-title">Succulent Combo</h5>
          <p class="card-text">Buy 1 Get 1 Free on succulent plants.</p>
          <span class="badge bg-success">Limited Time</span>
        </div>
      </div>
    </div>

    <div class="col-md-4 mb-3">
      <div class="card border-success h-100">
        <div class="card-body">
          <h5 class="card-title">Flower Plants</h5>
          <p class="card-text">Flat ₹100 OFF on flowering plants.</p>
          <span class="badge bg-success">Special Deal</span>
        </div>
      </div>
    </div>

  </div>
</div>
<div class="container my-5 text-center">
    <div class="row text-center">
  <h2>Customer Reviews ⭐</h2>

  <div class="col-md-4 p-2 mt-3">
    <div class="card-body card border-success">
    <h5 id="reviewName">Deepa</h5>
    <p id="reviewText">"Very healthy plants and fast delivery!"</p>
    <p>⭐⭐⭐⭐⭐</p>
  </div>
  </div>

  <div class="col-md-4 p-2 mt-3">
    <div class="card-body card border-success">
    <h5 id="reviewName">priya</h5>
    <p id="reviewText">"Plants arrived fresh and well packed. Good service!"</p>
    <p>⭐⭐⭐⭐</p>
  </div>
  </div>

  <div class="col-md-4 p-2 mt-3">
    <div class="card-body card border-success">
    <h5 id="reviewName">Hari</h5>
    <p id="reviewText">"Affordable price and nice variety of plants!"</p>
    <p>⭐⭐⭐⭐⭐</p>
  </div>
  </div>

  </div>

  <button class="btn btn-outline-success mt-3" onclick="nextReview()">Next Review</button>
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
export default Offers;