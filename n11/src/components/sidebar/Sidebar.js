import React, {useState } from "react";
import { links } from "../../data";
import logo from "../../logo.png";
import "./Sidebar.css"
import {useGlobalContext} from "../context/context"

function Sidebar() {
  
  const handle = useGlobalContext();
  console.log(`pageIndex is : ${handle.pageIndex}`);  
  
  
  const [open, setOpen] = useState(false);
  
  const handleOpen= (e) => {
    e.preventDefault();  
    

    if (e.currentTarget.className == "close-btn"){
      setOpen(!open);
      handle.handle_page_index(handle.pageIndex);
    }
    else{
      const url = e.currentTarget.getAttribute('data-url');    
      handle.handle_page_index(url);
    }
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
            <li key={id} data-url={url} className={`${open && "open"}`} onClick={handleOpen}>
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
