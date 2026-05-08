import React from "react";
import {FaTimes, FaWindowClose} from "react-icons/fa"
import "./header.css"



function Header(){    
    return (
        <div className="header">
            <h3 className="header-text">TODO List</h3>
            <button className="close-btn">
                <FaTimes/>
            </button>
        </div>
    )
}

export default Header;