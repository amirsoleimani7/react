import React, { use, useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { ToPersianNumber } from "topersiannumber";
import { useGlobalContext } from "./Context";
import { FiPlus, FiMinus } from "react-icons/fi";

function Cart({ number_of_items }) {
  const handle_cart = useGlobalContext();
  const [active, setActive] = useState("current");

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-10">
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
            <p className="w-[30px] aspect-square flex justify-center items-center rounded-lg bg-red-500 text-sm scale-75">
              {ToPersianNumber(handle_cart.cart_items.length)}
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
        <div className="w-[70%] mt-10 ">
          {handle_cart.cart_items.map((c, index) => {
            return (
              <div className="w-full grid grid-rows-[4fr_1fr] grid-cols-[1fr_9fr] p-2 border-b gap-4 mb-10">
                <div className="flex justify-center items-start">
                  <img
                    src={c.image}
                    alt=""
                    className="w-[100px] aspect-square object-cover"
                  />
                </div>
                <div className="">
                  <p className="w-[70%]">{c.desc}</p>
                </div>
                <div className="bg-white flex justify-center items-center text-red-500">
                  <div className="border rounded-lg w-[90%] h-[40px] flex justify-around items-center">
                    <button>
                      <FiPlus />
                    </button>
                    {c.qty}
                    <button>
                      <FiMinus />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1 font-bold">
                  <p>{ToPersianNumber(c.price)}</p>
                  <img
                    src="/images/toman.jpeg"
                    alt=""
                    className="w-[15px] object-fit aspect-square"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default Cart;
