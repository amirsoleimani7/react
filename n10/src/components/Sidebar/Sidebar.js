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
        <img src="./logo.png" alt="" className="logo" />
        <button className="close-btn">
          <FaTimes />
        </button>
      </div>

      <ul className="links">
        {links.map((link) => {
          const { id, url, text, icon } = link;
          return (
            <li key={id}>
              <a href={url}>
                {icon}
                {text}
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default Sidebar;
