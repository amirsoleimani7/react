import React from "react";

// logos
import { FaSearch,FaRegBell } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdLogin } from "react-icons/md";


function Header() {
  return (
    <div className="flex border-b-2 shadow-sm w-full h-[60px]">
      <img src="images/header-pic.svg" alt="" />
      <div className="">
        <input type="text" />
      </div>
      

    </div>
  );
}

export default Header;
