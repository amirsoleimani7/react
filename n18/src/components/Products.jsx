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
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <FaSortAmountDown />
          <p className="font-bold text-sm">مرتب سازی:</p>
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
      
      <div className="flex flex-wrap ">
        {P.products.map((p, index) => {
          return (
            <div className="w-[300px]  border p-2">
              <img
                src={p.image}
                alt=""
                className="object-cover w-[200px] aspect-square "
              />
              <LimitedParagraph text={p.desc} maxLength={80} />
              <div className="flex">
                <p>
                  <FaStar className="text-yellow-400" /> {p.rating}
                </p>
                <p>{p.qty} تعداد در انبار</p>
              </div>
              <div>
                <p className="text-end">{p.price} تومان</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
