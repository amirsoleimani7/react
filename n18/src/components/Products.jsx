import React from "react";
import { FaStar, FaSortAmountDown } from "react-icons/fa";
import P from "../data.json";

const LimitedParagraph = ({ text, maxLength = 100 }) => {
  const truncated =
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  return <p>{truncated}</p>;
};

function Products() {
  console.log(P.products);

  return (
    <div className="flex flex-col flex-wrap w-full gap-4">
      <div className="flex justify-between mt-4">
        <div className="flex gap-2 items-center">
          <FaSortAmountDown />
          <p className="font-semibold text-sm">مرتب سازی:</p>
          <div className="flex gap-2 items-center *:text-gray-600 *:text-sm">
            <button>پرفروش‌ترین</button>
            <button>مرتبط‌ترین</button>
            <button>پربازدید‌ترین</button>
            <button>جدید‌ترین</button>
            <button>ارزان‌ترین</button>
            <button>ارزان‌ترین</button>
          </div>
        </div>
        <p className="text-sm text-gray-600">6 کالا</p>
      </div>

      <div className="grid grid-cols-4  text-sm max-2xl:grid-cols-3 max-xl:grid-cols-2 max-lg:grid-cols-1 border-t">
        {P.products.map((p, index) => {
          return (
            <div className="flex gap-4 flex-col border-l border-b p-2 transition-all duration-100 ease-in-out hover:shadow-[0_0_10px_rgba(0,0,0,0.25)] hover:cursor-pointer">
              <img
                src={p.image}
                alt=""
                className="object-cover scale-[80%] w-[200px] self-center aspect-square "
              />
              <LimitedParagraph text={p.desc} maxLength={80} />
              <div className="flex text-sm justify-between">
                <p className=" rounded-2xl py-[1px] px-2 text-[10px] bg-[#fbf0e5] text-gray-600">
                  {p.qty} تعداد در انبار
                </p>
                <p className="flex-row-reverse flex items-center gap-1">
                  <FaStar className="text-yellow-400" /> {p.rating}
                </p>
              </div>
              <p className="text-end text-sm justify-end">{p.price}تومان</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
