import React, { use, useEffect, useState } from "react";
import { ToPersianNumber } from "topersiannumber";
import { useGlobalContext } from "./Context";
import { FiPlus, FiMinus } from "react-icons/fi";
import { IoIosColorFilter } from "react-icons/io";
import { LuShieldCheck } from "react-icons/lu";
import { LiaIndustrySolid } from "react-icons/lia";
import { BiTrash } from "react-icons/bi";
import { get_product_info } from "./Products";

function Cart() {
  const handle_cart = useGlobalContext();
  const [active, setActive] = useState("current");
  const [total_price, setTotalPrice] = useState(0);

  function handle_add_remove(e) {
    const { id, op } = e.currentTarget.dataset;
    if (op === "add") {
      handle_cart.handle_cart_items(
        get_product_info(id, handle_cart.cart_items),
        "add",
      );
    }
    if (op === "remove") {
      handle_cart.handle_cart_items(
        get_product_info(id, handle_cart.cart_items),
        "remove",
      );
    }
  }

  useEffect(() => {
    let new_price = 0;
    handle_cart.cart_items.map((c) => {
      new_price += c.price * c.amount;
    });

    setTotalPrice(new_price);
  }, [handle_cart.cart_items]);

  console.log(handle_cart.cart_items);

  return (
    <>
      <div className="flex flex-col items-center justify-center mt-10">
        <div className="w-[70%] flex border-b h-[50px]">
          <button
            className="flex items-center w-[120px] gap-1 rounded-md justify-center duration-75 transition-all ease-in-out"
            style={{
              borderBottom: `${active === "current" ? "4px solid red" : ""}`,
              color: `${active === "current" ? "red" : ""}`,
            }}
            onClick={() => {
              setActive("current");
            }}
          >
            سبد خرید{" "}
            <p className="w-[30px] aspect-square flex justify-center items-center rounded-lg bg-red-500 text-sm scale-75 text-white">
              {ToPersianNumber(handle_cart.cart_items.length)}
            </p>
          </button>
          <button
            className="flex items-center w-[120px] gap-1 rounded-md  justify-center duration-75 transition-all ease-in-out"
            style={{
              borderBottom: `${active === "next" ? "4px solid red" : ""}`,
              color: `${active === "next" ? "red" : ""}`,
            }}
            onClick={() => {
              setActive("next");
            }}
          >
            خرید بعدی
          </button>
        </div>
        <div className="flex mt-10">
          <div
            className="mt-10"
            style={{
              display: `${active === "current" ? "block" : "none"}`,
            }}
          >
            {handle_cart.cart_items.map((c, index) => {
              return (
                <div
                  className="w-full grid grid-rows-[4fr_1fr] grid-cols-[1fr_9fr] p-2 border-b gap-4 mb-10"
                  key={c.id}
                >
                  <div className="flex justify-center items-start">
                    <img
                      src={c.image}
                      alt=""
                      className="w-[100px] aspect-square object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <p className="text-[15px]">{c.desc}</p>
                    <div className="flex flex-col text-gray-600 text-sm">
                      <div className="flex items-center gap-2">
                        <IoIosColorFilter />
                        <div>
                          <p> رنگ {c.color[0]}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <LuShieldCheck />
                        <div>
                          <p> گارانتی {ToPersianNumber(c.guaranteeMonths)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <LiaIndustrySolid />
                        <div>
                          <p>دیجی کالا</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white flex justify-center items-center text-red-500">
                    <div className="border rounded-lg w-[90%] h-[40px] flex justify-around items-center">
                      <button
                        data-id={c.id}
                        data-op={"add"}
                        onClick={handle_add_remove}
                      >
                        <FiPlus />
                      </button>
                      {ToPersianNumber(c.amount)}
                      {c.amount === 1 ? (
                        <button
                          data-id={c.id}
                          data-op={"remove"}
                          onClick={handle_add_remove}
                        >
                          <BiTrash />
                        </button>
                      ) : (
                        <button
                          data-id={c.id}
                          data-op={"remove"}
                          onClick={handle_add_remove}
                        >
                          <FiMinus />
                        </button>
                      )}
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
          <div
            className="w-[300px] h-[200px] flex flex-col border rounded-lg white px-4 py-3 text-gray-700 sticky top-24"
            style={{
              display: `${active === "current" && handle_cart.cart_items.length > 0 ? "flex" : "none"}`,
            }}
          >
            <div className="flex justify-between text-sm">
              <p>
                قیمت کالاها ({ToPersianNumber(handle_cart.cart_items.length)})
              </p>
              <p className="flex items-center gap-1">
                {ToPersianNumber(total_price)}
                <img
                  src="/images/toman.jpeg"
                  alt=""
                  className="w-[15px] object-fit aspect-square"
                />{" "}
              </p>
            </div>
            <button className="w-full py-3  bg-red-500 text-white rounded-lg mt-auto">
              تایید و تکمیل سفارش
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
