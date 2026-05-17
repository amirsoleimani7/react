import React from "react";
import Cart from "./Cart";


// logos
import { FaSearch, FaRegBell } from "react-icons/fa";
import { MdLogin } from "react-icons/md";

function Header() {
  return (
    <div className=" flex justify-between border-b-2 shadow-sm w-full h-[80px] px-[7%] py-4">
      <div className="flex w-[70%] gap-4">
          <img src="images/header-pic.svg" className="w-[170px]" alt="" />
          <div className="w-[40%] flex items-center gap-2 rounded-full border-2 px-2 text-gray-500">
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
        <button className="h-full w-[40px] flex items-center justify-center rounded-l">
          <FaRegBell />
        </button>
        <button className="flex items-center justify-center gap-2 px-2 border-gray-300 font-bold border w-[120px] h-full rounded-lg">
          <MdLogin />
          <p className="text-xs">ورود | ثبت‌نام</p>
        </button>
        <div className="border-l  border-gray-300 h-[60%]"></div>
        <Cart/>
      </div>
    </div>
  );
}

export default Header;
