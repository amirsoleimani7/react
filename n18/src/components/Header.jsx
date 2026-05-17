import React from "react";

// logos
import { FaSearch, FaRegBell, FaBell } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { MdLogin } from "react-icons/md";

function Header() {
  return (
    <div className=" flex justify-between border-b-2 shadow-sm w-full h-[80px] p-4">
      <div className="flex w-[70%]">
          <img src="images/header-pic.svg" className="w-[10%]" alt="" />
          <div className="w-[25%] flex items-center gap-2 rounded-full border-2 px-2 text-gray-500">
            <FaSearch />
            <input
              name="search-field"
              type="text"
              className="focus:outline-none w-full"
              placeholder="جستجو"
            />
          </div>
      </div>

      <div className="items-center flex gap-2">
        <button className=" h-full w-[40px] flex items-center justify-center rounded-lg bg-red-500">
          <FaBell />
        </button>
        <button className="flex items-center gap-2 px-2 border-gray-300 font-bold border w-[120px] h-full rounded-lg">
          <MdLogin />
          <p className="text-xs">ورود | ثبت‌نام</p>
        </button>
        <div className="border-l  border-gray-300 h-[60%]"></div>

        
      </div>
    </div>
  );
}

export default Header;
