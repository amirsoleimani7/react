import React, { useState } from "react";
import { links } from "../../data";
import logo from "../../logo.png";
import { FaTimes } from "react-icons/fa";
import { keyboard } from "@testing-library/user-event/dist/keyboard";
import "./Sidebar.css"

function Sidebar() {
  
  const [open, setOpen] = useState(false);
  
  const handleOpen= (e) => {
    e.preventDefault();  // Stops page refresh/navigation
    setOpen(!open);
  }

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-header">
        {
          open && <h1>Zizigolo</h1>
        }
        <button className="close-btn" onClick={handleOpen}>
            <img src={logo} alt="" className="logo" />
        </button>
      </div>
      <div className="sep"></div>
      <ul className="links">
        {links.map((link) => {
          const { id, url, text, icon} = link;
          return (
            <li key={id} onClick={handleOpen}>
              <a href={url}>
                {icon}
                {
                  open && text
                }
              </a>
            </li>
          );
        })}
      </ul>
      <div className="sep"></div>
    </aside>
  );
}

export default Sidebar;
