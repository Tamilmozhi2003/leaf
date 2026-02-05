import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image12 from '../assets/images/about.jpg';
import image13 from '../assets/images/insta1.jpg';
import image14 from '../assets/images/insta2.jpg';
import image15 from '../assets/images/insta3.jpg';
import image16 from '../assets/images/insta4.jpg';



function About()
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

<section>
    <h2 className= "fw-bold">About Our Plant Shop</h2>
    <p className="fw-bold text-primary">Welcome to Green Leaves Shop – your one-stop destination for fresh, healthy, and affordable plants.  
  We bring nature closer to your home with a wide range of indoor plants, outdoor plants, flowering plants, and medicinal herbs.  
 </p>
    <div className="mt-3 mb-3">
        < img src={image12} className="d-block w-100" alt="leaf"/>
    </div>
    
      <h1 className="fw-bold text-success">Fresh Plants for a Greener Life.</h1>
      <p className="text-black fw-bold">
     GreenLeaf Plant Shop provides fresh indoor and outdoor plants to make your home and garden beautiful.  
    We focus on quality, eco-friendly growing methods, and customer satisfaction.  
    Our plants are healthy, affordable, and suitable for all seasons.  
    We also guide customers on plant care and maintenance.
    Start your green journey with us and turn your space into a beautiful green paradise.  
    Make your space green with GreenLeaf 🌿
      </p>
      <Link to="/Contact" className="btn btn-primary">
        Order Now
      </Link>
    
 



</section>
<section class="container my-5">

  <h4 class="text-center mb-4 fw-bold">Follow us on Instagram</h4>

  <div class="row g-3 justify-content-center">

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image13} class="img-fluid rounded" alt="Instagram 1"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image14} class="img-fluid rounded" alt="Instagram 2"/>
    </div>

    
    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image15} class="img-fluid rounded" alt="Instagram 3"/>
    </div>


    <div class="col-6 col-sm-4 col-md-3 mb-2">
      <img src={image16} class="img-fluid rounded" alt="Instagram 4"/>
    </div>

  </div>
</section>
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
export default About;