import React, { useEffect, useState } from "react";
import { FaStar, FaSortAmountDown } from "react-icons/fa";
import { ToPersianNumber } from "topersiannumber";

import P from "../data.json";

const LimitedParagraph = ({ text, maxLength = 100 }) => {
  const truncated =
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  return <p className="text-[12px]">{truncated}</p>;
};

const get_num_product = (data) => {
  // first get the list of qtys
  const num = data.map((d) => d.qty);
  return num.reduce((a, b) => a + b, 0);
};

function Products() {
  const [data, setData] = useState(P.products);

  useEffect(() => {
    setData(P.products);
  }, P.products);

  console.log(data);

  return (
    <div className="flex flex-col flex-wrap w-full gap-4">
      <div className="flex justify-between mt-4">
        <div className="flex gap-2 items-center">
          <FaSortAmountDown />
          <p className="font-semibold text-[12px]">مرتب سازی:</p>
          <div className="flex gap-2 items-center *:text-gray-600 text-[12px]">
            <button>پرفروش‌ترین</button>
            <button>مرتبط‌ترین</button>
            <button>پربازدید‌ترین</button>
            <button>جدید‌ترین</button>
            <button>ارزان‌ترین</button>
            <button>ارزان‌ترین</button>
          </div>
        </div>
        <p className=" text-gray-600 text-[12px]">
          {ToPersianNumber(get_num_product(data))} کالا
        </p>
      </div>

      <div className="grid grid-cols-4  text-sm max-2xl:grid-cols-3 max-xl:grid-cols-2 max-lg:grid-cols-1 border-t">
        {data.map((p, index) => {
          return (
            <div
              className="flex gap-4 flex-col border-l border-b p-2 transition-all duration-100 ease-in-out hover:shadow-[0_0_10px_rgba(0,0,0,0.25)] hover:cursor-pointer"
              key={p.id}
            >
              <img
                src={p.image}
                alt=""
                className="-z-10 object-cover scale-[80%] w-[200px] self-center aspect-square "
              />
              <LimitedParagraph text={p.desc} maxLength={80}/>
              <div className="flex text-sm justify-between">
                <p className=" rounded-2xl py-[1px] px-2 text-[10px] bg-[#fbf0e5] text-gray-600">
                  {ToPersianNumber(p.qty)} تعداد در انبار
                </p>
                <p className="flex-row-reverse flex items-center gap-1 text-[12px]">
                  <FaStar className="text-yellow-400" /> {ToPersianNumber(p.rating)}
                </p>
              </div>
              <div className="text-end text-[12px] flex justify-end gap-1">
                <p>{ToPersianNumber(p.price)}</p>
                <img
                  src="images/toman.jpeg"
                  alt="not found!"
                  className="w-[15px] object-fit aspect-square"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
