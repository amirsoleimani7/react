import React, { useEffect, useState } from "react";
import { links } from "../../data";
import logo from "../../logo.png";
import { FaTimes } from "react-icons/fa";
import { keyboard } from "@testing-library/user-event/dist/keyboard";
import "./Sidebar.css"
import {useGlobalContext} from "../../context";

function Sidebar() {
  
  const data = useGlobalContext();
  const [open, setOpen] = useState(false);
  
  
  // when the value of data meaning data.open changes
  useEffect(() => {
    setOpen(data.open);
  },[data])  

  const handleOpen= (e) => {
    e.preventDefault();  
    setOpen(!open);
  }
  
  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-header">
        <button className="close-btn" onClick={handleOpen}>
            <img src={logo} alt="" className="logo" />
        </button>
        {
          open && <h1>الکی</h1>
        }
        
      </div>
      <div className={`sep ${open && "open"}`}>
        {
          open && <h4>منوی اصلی</h4>
        }
      </div>
      <ul className="links">
        {links.map((link) => {
          const { id, url, text, icon} = link;
          return (
            <li key={id} className={`${open && "open"}`} onClick={handleOpen}>
              <a href={url} className={`${open && "open"}`}>
                {icon}
                {
                  open && <p>{text}</p>
                }
              </a>
            </li>
          );
        })}
      </ul>
      <div className={`sep ${open && "open"}`}>
      {
          open && <h4>بقیه</h4>
      }
      </div>

    </aside>
  );
}

export default Sidebar;
