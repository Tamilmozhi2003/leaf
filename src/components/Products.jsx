import React from 'react';
import { Link } from 'react-router-dom'; 
import icon from '../assets/images/icon.jpg';  
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import image2 from '../assets/images/snakeplant.jpg';
import image3 from '../assets/images/peace.jpg';
import image4 from '../assets/images/aloe.jpg';
import image5 from '../assets/images/money.jpg';
import image6 from '../assets/images/bamboo.jpg';
import image7 from '../assets/images/roseplant.jpg';
import image8 from '../assets/images/Cactus.jpg';
import image9 from '../assets/images/Areca Palm.jpg';
import image10 from '../assets/images/spider.jpg';
import image11 from '../assets/images/tulsi.jpg';






function product()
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
          <Link to="/Products" className="nav-link text-black d-flex align-items-center">Product</Link>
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
<div class="container mt-4 ml-2 ">
    <h4 className="text-center mb-2 fw-bold mb-4">Our Plants Collection 🌱</h4>
    <div class="row justify-content-center g-4">

<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3 ">
      <div class="card position-relative h-100">
        
        <img src={image2} class="card-img-top img-fluid" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Snake Plant</h5>
          <p class="card-text">₹299</p>
          <button class="btn btn-success" onclick="addCart('Snake Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

    <div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image3} class="card-img-top img-fluid" alt="plant"/>
        <div class="card-body text-center">
           <h5 class="card-title">Peace Lily</h5>
          <p class="card-text">₹349</p>
          <button class="btn btn-success" onclick="addCart('Peace Lily')">Add to Cart</button>
        </div>
      </div>
    </div>
    <div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image4} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
         <h5 class="card-title">Aloe Vera</h5>
          <p class="card-text">₹199</p>
          <button class="btn btn-success" onclick="addCart('Aloe Vera')">Add to Cart</button>
        </div>
      </div>
    </div>

    <div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100"> 
        <img src={image5} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Money Plant</h5>
          <p class="card-text">₹249</p>
          <button class="btn btn-success" onclick="addCart('Money Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image6} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Bamboo Plant</h5>
          <p class="card-text">₹299</p>
          <button class="btn btn-success" onclick="addCart('Bamboo Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image7} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Rose Plant</h5>
          <p class="card-text">₹399</p>
          <button class="btn btn-success" onclick="addCart('Rose Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>

<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image8} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Cactus</h5>
          <p class="card-text">₹149</p>
          <button class="btn btn-success" onclick="addCart('Cactus')">Add to Cart</button>
        
        </div>
      </div>
    </div>
<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image9} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
         <h5 class="card-title">Areca Palm</h5>
          <p class="card-text">₹499</p>
          <button class="btn btn-success" onclick="addCart('Areca Palm')">Add to Cart</button>
        
        </div>
      </div>
    </div>

    <div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image10} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
          <h5 class="card-title">Spider Plant</h5>
          <p class="card-text">₹279</p>
          <button class="btn btn-success" onclick="addCart('Spider Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>
<div class="col-lg-3 col-md-4 col-6 mb-4 mt-3">
      <div class="card position-relative h-100">
        
        <img src={image11} class="card-img-top" alt="plant"/>
        <div class="card-body text-center">
         <h5 class="card-title">Tulsi Plant</h5>
          <p class="card-text">₹199</p>
          <button class="btn btn-success" onclick="addCart('Tulsi Plant')">Add to Cart</button>
        
        </div>
      </div>
    </div>
    </div>
</div>



<div class="container my-5">
  <h2 class="text-center mb-4">Categories</h2>
  <div class="row text-center">

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="border p-3 rounded card border-success">
        <h5>Indoor Plants</h5>
        <p>Perfect for home & office</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="border p-3 rounded card border-success">
        <h5>Outdoor Plants</h5>
        <p>Grow your garden fresh</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="border p-3 rounded card border-success">
        <h5>Flower Plants</h5>
        <p>Colorful blooming plants</p>
      </div>
    </div>

    <div class="col-md-3 col-sm-6 mb-3">
      <div class="border p-3 rounded card border-success">
        <h5>Medicinal Plants</h5>
        <p>Healthy herbal plants</p>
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
export default product;