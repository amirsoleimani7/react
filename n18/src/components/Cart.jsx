import React, { use, useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { ToPersianNumber } from "topersiannumber";
import { useGlobalContext } from "./Context";

function Cart({ number_of_items }) {
  const handle_cart = useGlobalContext();
  const [active, setActive] = useState("current");

  return (
    <>
      <div className="flex justify-center mt-10">
        <div className="w-[70%] flex border-b h-[50px]">
          <button
            className="flex items-center w-[120px] gap-1 rounded-md justify-center duration-75 transition-all ease-in-out"
            style={{
              borderBottom: `${active === "current" ? "4px solid red" : ""}`,
            }}
            onClick={() => {
              setActive("current");
            }}
          >
            سبد خرید{" "}
            <p className="w-[35px] aspect-square flex justify-center items-center rounded-lg bg-red-500 text-sm scale-75">
              {handle_cart.cart_items.length}
            </p>
          </button>
          <button
            className="flex items-center w-[120px] gap-1 rounded-md  justify-center duration-75 transition-all ease-in-out"
            style={{
              borderBottom: `${active === "next" ? "4px solid red" : ""}`,
            }}
            onClick={() => {
              setActive("next");
            }}
          >
            خرید بعدی
          </button>
        </div>
      </div>
    </>
  );
}

export default Cart;
