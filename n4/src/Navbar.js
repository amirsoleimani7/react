import React, { useRef, useState ,useEffect} from "react";
import logo from "./logo.png";
import { FaBars, FaTimes } from "react-icons/fa";
import { links, socials } from "./data";

function Navbar() {
  
  const [showLinks , setShowLinks] = useState(false);
  const LinksContainerRef = useRef(null);
  const linksRef = useRef(null);
  
  
  // useEffect(()=> {
    
  // }, [showLinks])

  

  const handleClick = () => {
    setShowLinks(!showLinks);
  }
  
  
  return (
    <nav>
      <div className="container">
        <div className="logo">
          <button onClick={handleClick} className="nav-toggle">
            {
              showLinks ? <FaTimes/> : <FaBars/>  
            }
          </button>
           
          <img src={logo} alt="site's logo" />
        </div>
        <div className={showLinks === true ? "links active" : "links"} ref={LinksContainerRef}>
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
