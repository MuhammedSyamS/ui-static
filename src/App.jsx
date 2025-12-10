import React from "react"
import { useState } from "react";
import './App.css'


    
function App() {
 return (
   <>
< div className="body">
    <h1 className="heading">My Blog</h1>
    <h4 className="sub-heading">Welcome To The Blog Of <span className="bg-color-change">unknown</span></h4>
    <div className="body-section">
    <div className="body-section-image"></div>
     <h2 className="title-card-writing">TITLE HEADING</h2>
     <h3 className="title-card-writing">Title description, <span className="color-change"> April 7, 2014</span></h3>

    <p className="about">Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. 
      Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor
      cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus
      ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non
      fringillaPhasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, 
      ultricies congue gravida diam non fringilla.
    </p>

  <div className="bottom-section">
  <div className="button">READ MORE &gt;&gt;</div>
  <div className="comments"> comments </div>
  <div className="count">5</div> 
  </div>
  </div>
  
 


  <div className="card mb-3" id="blog-card">
  <img src="/bridge.jpg" class="card-img-top" alt="No Icon"/>
  <div className="card-body">
    <h5 className="card-title">BLOG ENTRY</h5>
     <h3 className="title-card-writings">Title description, <span className="color-change"> April 2, 2014</span></h3>
    <p className="card-text">on the card title and make up the bulk of the card's content.
      Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. card's content.
      Sed mattis nunc id lorem euismod placerat.on the card title and make up the bulk of the 
      Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. 
      Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor
      cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus
      ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non
      fringillaPhasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut 
      rutrum. Sed vitae justo condimentum, porta lectus vitae,rutrum. Sed vitae justo condimentum, 
      porta lectus vitae, 
     .</p>
    <p className="card-text"><small className="text-muted">Last updated 3 mins ago</small></p>
  

  <div className="bottom-section">
  <div className="button">READ MORE &gt;&gt;</div>
  <div className="comments"> comments </div>
  <div className="count">5</div> 
  </div>
  </div>
  </div>


 
  <div className="card">
  <img src="/avatar_g.jpg" className="card-img-top" alt="No Icon"/>
  <div className="card-body">
    <h5 className="card-title">My Name</h5>
    <div className="card-text"><p>Some quick example text to build on the card title and make up the bulk of the card's content.Some quick example text to build 
      </p>
  </div>
  </div>
  </div>
  
 


<div className="card" id="headers">
  <div className="card-header">
    <h4>Popular Posts</h4>
  </div>
  <ul className="list-group list-group-flush">
    <li className="list-group-item"> <div className="editings">  <img src="/workshop.jpg" alt="No-Icon" width={"50px"}/> 
    <span className="positions-I">Ecosystem </span><span className="position-I">Biodiversity</span> </div>  </li>
    <li class="list-group-item">  <div className="editings"> <img src="/skies.jpg" alt="No-Icon" width={"50px"}/> 
    <span className="positions-II">Sustainability</span>  <span className="position-II">Pollution</span> </div></li>
    <li class="list-group-item">  <div className="editings">  <img src="/rock.jpg" alt="No-Icon" width={"50px"}/> 
    <span className="positions-III"> Conservation </span> <span className="position-III">Deforestation</span> </div> </li>
    <li class="list-group-item">  <div className="editings">  <img src="/gondol.jpg" alt="No-Icon" width={"50px"}/>
    <span className="positions-IV">Emissions </span> <span className="position-IV">Climate</span> </div> </li>
  </ul>
</div>

<div className="card" id="tags">
  <div className="card-header">
    <h2>Tags</h2>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item"> <p> <span className="travel">Travel</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">New York</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">London</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">IKEA</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">Clothing</span>  &nbsp;<span className="color-changes">Shopping</span>&nbsp;&nbsp;&nbsp;</p> 
    <p> <span className="color-changes">Norway</span>   &nbsp;&nbsp;&nbsp; <span className="color-changes">DIY</span>  &nbsp;&nbsp;&nbsp; <span className="color-changes">Ideas</span>&nbsp;&nbsp;&nbsp; <span className="color-changes">Baby</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">Family Travel</span>   &nbsp;&nbsp;&nbsp; <span className="color-changes">New York</span> &nbsp;&nbsp;&nbsp;</p>
    <p> <span className="color-changes">News</span> &nbsp;&nbsp;&nbsp;<span className="color-changes">Clothing</span> &nbsp;&nbsp;&nbsp; <span className="color-changes">Shopping</span> &nbsp;&nbsp;&nbsp;<span className="color-changes"> Sports Ideas</span>&nbsp;&nbsp;&nbsp;   &nbsp;&nbsp;&nbsp; </p></li>
   
  </ul>
</div>

<div className="footer">
  <div className="btns">
    <button className="btn-1">
      Previous
    </button>
    &nbsp;
    <button className="btn-2">
      Next &gt;&gt;
    </button>

    <p className="link">Powered by <span className="underline">w3.css</span></p>

  </div>
</div>
</div>
</>
 );
}


export default App