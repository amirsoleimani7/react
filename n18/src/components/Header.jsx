import React, { useEffect, useState } from "react";
import Cart from "./Cart";

// logos
import { FaSearch, FaRegBell } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { MdLogin } from "react-icons/md";
import { useGlobalContext } from "./Context.jsx";

// router stuff
import { Link } from "react-router-dom";
import { ToPersianNumber } from "topersiannumber";

function Header() {
  const data = useGlobalContext();

  return (
    <div className="flex justify-between border-b border-[#d0d0d0] w-full h-[80px] py-4 px-[7%] max-2xl:px-2">
      <Link
        to={"/"}
        className="w-[170px] ml-2 flex items-center justify-center"
      >
        <img src="images/header-pic.svg" alt="" className="object-cover" />
      </Link>
      <div className="flex w-[70%] gap-4 max-md:hidden">
        <div className=" w-[50%] flex h-full items-center gap-2 border-2 px-4 text-gray-500 bg-[#f0f0f1] focus-within:h-[400px] transition-all ease-in-out duration-75 focus-within:translate-y-[-5px] rounded-3xl">
          <div className="flex items-center self-start w-full rounded-3xl  px-2 focus-within:bg-white p-2 focus-within:mt-4 duration-300 tranistion-all ease-in-out">
            <FaSearch className="" />
            <input
              name="search-field"
              type="text"
              className="focus:outline-none w-full bg-transparent mr-2 py-auto"
              placeholder="جستجو"
            />
          </div>
        </div>
      </div>

      <div className="items-center flex gap-2 *:cursor-pointer">
        <button className="h-full w-[40px] flex items-center justify-center rounded-l">
          <FaRegBell />
        </button>
        <button className="flex items-center justify-center gap-2 px-2 border-gray-300 font-bold border w-[120px] h-full rounded-lg">
          <MdLogin />
          <p className="text-xs">ورود | ثبت‌نام</p>
        </button>
        <div className="relative">
          <div>
            <Link
              to={"/cart"}
              className="h-full w-[40px] flex items-center justify-center rounded-l"
            >
              <FiShoppingCart />
            </Link>
          </div>
          {data.cart_items.length ? (
            <div className="absolute bg-red-600 -bottom-2 right-1 text-white w-4 flex justify-center items-center scale-75 rounded-md">
              {ToPersianNumber(data.cart_items.length)}
            </div>
          ) : (
            ""
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
