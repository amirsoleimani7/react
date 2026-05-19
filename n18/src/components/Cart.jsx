import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { ToPersianNumber } from "topersiannumber";

function Cart({ number_of_items }) {
  console.log(number_of_items);
  
  return (
    <>
      <button className="relative w-full bg-red-500 h-screen flex justify-center items-center">
        <FiShoppingCart />
        <div className="absolute min-w-4 scale-[.78] rounded-md text-sm right-1 bottom-1 bg-red-600 text-white">
          {ToPersianNumber(number_of_items)}
        </div>
      </button>
    </>
  );
}

export default Cart;
