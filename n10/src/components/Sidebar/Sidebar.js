import React from "react";
import { links } from "../../data";
import logo from "../../logo.png";
import { FaTimes } from "react-icons/fa";
import { keyboard } from "@testing-library/user-event/dist/keyboard";
import "./Sidebar.css"

function Sidebar() {
  return (
    
    <aside className="sidebar show-sidebar">
      <div className="sidebar-header">
        <button className="close-btn">
            <img src={logo} alt="" className="logo" />
        </button>
      </div>
      <div className="sep"></div>
      <ul className="links">
        {links.map((link) => {
          const { id, url, text, icon } = link;
          return (
            <li key={id}>
              <a href={url}>
                {icon}
                {/* {text} */}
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
