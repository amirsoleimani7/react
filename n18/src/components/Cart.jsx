import React from "react";
import { FiShoppingCart } from "react-icons/fi";
import { ToPersianNumber } from "topersiannumber";
import { useGlobalContext } from "./Context";

function Cart({ number_of_items }) {
  const handle_cart = useGlobalContext();

  return (
    <>
      <div className="flex justify-center mt-10">
        <div className="w-[70%] flex border-b h-[50px]">
          <button className="flex items-center w-[120px] gap-1 rounded-lg border-b-4 border-red-500 justify-center">
            سبد خرید{" "}
            <p className="w-[35px] aspect-square flex justify-center items-center rounded-lg bg-red-500 text-sm scale-75">
              {handle_cart.cart_items.length}
            </p>
          </button>
          <button className="w-[100px]">خرید بعدی</button>
        </div>
      </div>
    </>
  );
}


export default Cart;
