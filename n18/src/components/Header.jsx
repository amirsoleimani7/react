import React from "react";

// logos
import { FaSearch, FaRegBell } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdLogin } from "react-icons/md";

function Header() {
  return (
    <div className=" flex border-b-2 shadow-sm w-full h-[80px] p-4">
      <img src="images/header-pic.svg" alt="" />
      <div className="flex items-center gap-2 rounded-full border-2 px-2 text-gray-500">
        <FaSearch/>
        <input 
        name="search-field" 
        type="text" 
        className="focus:outline-none"
        placeholder="something" 
        />
      </div>
    </div>
  );
}

export default Header;

