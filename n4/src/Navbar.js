import React, { useState } from "react";
import logo from "./logo.png";
import { FaBars, FaTwitter, FaTimes } from "react-icons/fa";
import { links, socials } from "./data";

function Navbar() {
  
  const [showLinks , setShowLinks] = useState("0px");
  

  const handleClick = () => {
    setShowLinks(showLinks === "0px" ? "16rem" : "0px");  
    console.log(`current show links is : ${showLinks}`);
  }
  
  return (
    <nav>
      <div className="container">
        <div className="logo">
          <button onClick={handleClick} className="nav-toggle">
            {
              showLinks === "0px" ? <FaBars/> : <FaTimes/>  
            }
          </button>
          
          <img src={logo} alt="site's logo" />
        </div>
        <div className="links" style={{height : showLinks}}>
          <ul className="list">
            {links.map((link, index) => {
              // destructure of the object
              const { id, url, text } = link;
              return (
                <li key={id}>
                  <a href={url}> {text}</a>
                </li>
              );
            })}
          </ul>
        </div>
        <ul className="socials">
          {socials.map((social, index) => {
            const { id, url, icon } = social;
            return (
              <li key={id}>
                <a href={url}> {icon} </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
