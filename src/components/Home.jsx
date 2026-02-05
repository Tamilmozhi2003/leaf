import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image1 from '../assets/images/product1.jpg';
import image2 from '../assets/images/product2.jpg';
import image3 from '../assets/images/product3.jpg';



function Home()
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

<h1 className="text-primary">Grow Your Space with GreenLeaf🌿</h1>
<div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={image1} class="d-block w-100" alt="plant"/>
    </div>
    <div class="carousel-item">
      <img src={image2} class="d-block w-100" alt="plant"/>
    </div>
    <div class="carousel-item">
      <img src={image3} class="d-block w-100" alt="plant"/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>


<section>
 
    <div className="text-center">
      <h1 className="fw-bold text-success"> Fresh plants for a healthy and green life 🌱</h1>
      
      <p className="fw-bold text-black">

  <li>Fresh & healthy plants directly from nursery</li>
  <li>Indoor, outdoor, flower & medicinal plants</li>
  <li>Affordable prices for all customers</li>
  <li>Easy plant care guidance</li>
  <li>Fast & safe home delivery</li>

      </p>
      <Link to="/Products" className="btn btn-success">
        Shop Now
      </Link>
    </div>
</section>

<div class="container my-5">
  <h2 class="text-center mb-4">Our Services</h2>
  <div class="row text-center">

    <div class="col-md-3 mb-2">
      <div class="card p-3 h-100 card border-success">
        <h5>Free Delivery</h5>
        <p>We deliver fresh plants safely to your home.</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 h-100 card border-success">
        <h5>Plant Care Guide</h5>
        <p>Get easy tips to keep your plants healthy.</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 h-100 card border-success">
        <h5>Eco-Friendly</h5>
        <p>All plants are grown using natural methods.</p>
      </div>
    </div>

    <div class="col-md-3 mb-2">
      <div class="card p-3 h-100 card border-success">
        <h5>24/7 Support</h5>
        <p>Our team is always ready to help you.</p>
      </div>
    </div>

  </div>
</div>
<div class="container my-5 text-center">
  <h2>Today’s Offers 🌿</h2>
  <p>🌱 Flat 20% OFF on all Indoor Plants! 🪴 Buy 1 Get 1 Free on Succulents!</p>
  <Link to ="Offers" class="btn btn-success mt-2" onclick="showTodayOffer()">Show Today Offer</Link>
  <p id="todayOffer" class="fw-bold text-success mt-3"></p>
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
export default Home;