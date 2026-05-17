import React from "react";
import { FaStar } from "react-icons/fa";
import P from "../data.json";

const LimitedParagraph = ({ text, maxLength = 100 }) => {
  const truncated = text.length > maxLength 
    ? text.slice(0, maxLength) + '...' 
    : text;
  
  return <p>{truncated}</p>;
};


function Products() {
  console.log(P.products);

  return (
    <div className="flex gap-2 px-[7%] max-2xl:px-2 flex-wrap">
      {P.products.map((p, index) => {
        return (
          <div className="flex flex-col flex-1 border border-gray-500 p-2">
            <img src={p.image} alt="" className="object-cover h-[60%] " />
            <LimitedParagraph text={p.desc} maxLength={80} />
            <div className="flex ">
                <p><FaStar className="text-yellow-400"/> {p.rating}</p>
                <p>{p.qty} تعداد در انبار</p>
            </div>
            <div>
                <p className="text-end">{p.price} تومان</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Products;
