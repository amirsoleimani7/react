import React, { useEffect, useState } from "react";
import { FaStar, FaSortAmountDown, FaSortAmountUp } from "react-icons/fa";
import { ToPersianNumber } from "topersiannumber";
import P from "../data.json";
import { useGlobalContext } from "./Context";

// TODO : fix boredr-left on the last elements
// TODO : fix if something duplicate add the amount
// TODO : fix the bug of clicking twice for sorting to take effect (FIXED)

const LimitedParagraph = ({ text, maxLength = 100 }) => {
  const truncated =
    text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

  return <p className="text-[12px]">{truncated}</p>;
};

const get_num_product = (data) => {
  const num = data.map((d) => d.qty);
  return num.reduce((a, b) => a + b, 0);
};

const sort_based = (data, based_on, direction) => {
  if (direction) {
    return [...data].sort((a, b) => a[based_on] - b[based_on]);
  } else {
    return [...data].sort((a, b) => b[based_on] - a[based_on]);
  }
};

export const get_product_info = (product_id, data_set) => {
  return data_set.filter((d) => d.id === product_id)[0];
};

function Products() {
  const handle_data = useGlobalContext();

  useEffect(() => {
    console.log(handle_data.cart_items);
  }, [handle_data.cart_items]);

  const [data, setData] = useState(P.products);
 
  const [sort_option, setSortOption] = useState({
    option: "price",
    direction: true,
  });

  useEffect(() => {
    const new_list = sort_based(
      P.products,
      sort_option.option,
      sort_option.direction,
    );

    setData(new_list);
  }, [sort_option]);

  useEffect(() => {
    setData(P.products);
  }, [P.products]);

  const handle_reverse_sort = () => {
    setSortOption({
      ...sort_option,
      direction: !sort_option.direction,
    });
  };

  const handle_purchase = (e) => {
    const { productId } = e.target.dataset;

    const {
      id,
      title,
      image,
      price,
      year,
      availableBrand,
      desc,
      guaranteeMonths,
      color,
    } = get_product_info(productId, data);

    const query_data = {
      id,
      title,
      image,
      price,
      year,
      availableBrand,
      desc,
      guaranteeMonths,
      color,
    };
    

    const res = handle_data.handle_cart_items(
        get_product_info(query_data.id, data),
        "add",
      );

    if (res) {
      // need to update data
      console.log(handle_data.cart_items);
    }
  };

  return (
    <div className="flex flex-col flex-wrap w-full gap-4">
      <div className="flex justify-between mt-4">
        <div className="flex gap-2 items-center">
          {!sort_option.direction ? (
            <FaSortAmountDown
              className="hover:cursor-pointer"
              onClick={handle_reverse_sort}
            />
          ) : (
            <FaSortAmountUp
              className="hover:cursor-pointer"
              onClick={handle_reverse_sort}
            />
          )}

          <p className="font-semibold text-[12px]">مرتب سازی:</p>
          <div className="flex gap-2 items-center *:text-gray-600 text-[12px] *:duration-200 *:ease-in-out *:tranistion-color">
            <button
              style={{
                color: `${sort_option.option === "rating" ? "red" : ""}`,
              }}
              onClick={() => {
                setSortOption({
                  option: "rating",
                  direction: false,
                });
              }}
            >
              <p>امتیاز</p>
            </button>
            <button
              style={{
                color: `${sort_option.option === "qty" ? "red" : ""}`,
              }}
              onClick={() => {
                setSortOption({
                  option: "qty",
                  direction: false,
                });
              }}
            >
              تعداد
            </button>
            <button
              style={{
                color: `${sort_option.option === "year" ? "red" : ""}`,
              }}
              onClick={() => {
                setSortOption({
                  option: "year",
                  direction: false,
                });
              }}
            >
              جدید‌ترین
            </button>

            <button
              style={{
                color: `${sort_option.option === "price" && sort_option.direction === false ? "red" : ""}`,
              }}
              onClick={() => {
                setSortOption({
                  option: "price",
                  direction: false,
                });
              }}
            >
              گرانترین
            </button>
            <button
              style={{
                color: `${sort_option.option === "price" && sort_option.direction === true ? "red" : ""}`,
              }}
              onClick={() => {
                setSortOption({
                  option: "price",
                  direction: true,
                });
              }}
            >
              ارزان‌ترین
            </button>
          </div>
        </div>
        <p className=" text-gray-600 text-[12px]">
          {ToPersianNumber(get_num_product(data))} کالا
        </p>
      </div>

      <div className="grid grid-cols-4 text-sm max-2xl:grid-cols-3 max-xl:grid-cols-2 max-lg:grid-cols-1 border-t">
        {sort_based(data, sort_option, true).map((p, index) => {
          return (
            <div
              className="flex gap-4 flex-col border-l border-b p-2 transition-all duration-100 ease-in-out hover:shadow-[0_0_10px_rgba(0,0,0,0.20)] cursor-pointer"
              key={p.id}
            >
              <img
                src={p.image}
                alt=""
                className="-z-10 object-cover scale-[80%] w-[200px] self-center aspect-square "
              />
              <LimitedParagraph text={p.desc} maxLength={80} />
              <div className="flex text-sm justify-between">
                <p className=" rounded-2xl py-[1px] px-2 text-[10px] bg-[#fbf0e5] text-gray-600">
                  {ToPersianNumber(p.qty)} تعداد در انبار
                </p>
                <p className="flex-row-reverse flex items-center gap-1 text-[12px]">
                  <FaStar className="text-yellow-400" />{" "}
                  {ToPersianNumber(p.rating)}
                </p>
              </div>
              <div className="text-end text-[12px] flex justify-between gap-1">
                <div className="flex gap-1 items-center">
                  <p>{ToPersianNumber(p.price)}</p>
                  <img
                    src="images/toman.jpeg"
                    alt="not found!"
                    className="w-[15px] object-fit aspect-square"
                  />
                </div>
                <button
                  className="bg-red-500  w-[50px] h-[30px] rounded-lg  duration:100 transition-all ease-in-out hover:cursor-pointer active:translate-y-[1px] active:scale-[1.02]"
                  data-product-id={p.id}
                  onClick={handle_purchase}
                >
                  خرید
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Products;

