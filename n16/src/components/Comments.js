import React, { useEffect, useState } from "react";
import people from "../data.js";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";
import { FaPeoplePulling } from "react-icons/fa6";

// for index bounds
const check_index = (first, last, current_num, operator) => {
  if (operator === "remove") {
    if (current_num - 1 < first) {
      return last;
    } else {
      return current_num - 1;
    }
  }

  if (operator === "add") {
    if (current_num + 1 > last) {
      return first;
    } else {
      return current_num + 1;
    }
  }
};

function Comments() {
  const [index, setIndex] = useState(1);
  console.log(index);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) =>
        check_index(
          Math.min(...people.map((p) => p.id)),
          Math.max(...people.map((p) => p.id)),
          prevIndex,
          "add",
        ),
      );
    }, 3000);

    // Cleanup timer when component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array - runs once on mount

  return (
    <div className="con">
      <div className="relative w-full h-[350px] rounded-lg overflow-hidden bg-slate-600  border-cyan-400 border-[1px]">
        {people.map((p, i) => {
          return (
            <div
              key={p.id}
              className={`duration-500 ease-in-out absolute top flex items-center justify-center p-[1rem] ${p.id === index ? "translate-x-[0]" : ""} ${p.id < index ? "translate-x-full" : ""} ${p.id > index ? "-translate-x-full" : ""}`}
            >
              <button
                className="hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3] text-white bg-slate-400 rounded-[100%]  p-2 flex justify-center items-center"
                onClick={() => {
                  setIndex(
                    check_index(
                      Math.min(...people.map((p) => p.id)),
                      Math.max(...people.map((p) => p.id)),
                      index,
                      "remove",
                    ),
                  );
                }}
              >
                <FaChevronLeft />
              </button>
              <div className="text-white user-container flex items-center flex-col">
                <img
                  src={p.image}
                  alt={p.name}
                  className="rounded-[100%] w-[150px] border-cyan-600 border-[2px] aspect-square object-cover"
                />
                <h3 className="text-xl font-[500]">{p.name}</h3>
                <p className="text-sm">{p.title}</p>
                <p className="text-center mt-3">{p.quote}</p>
              </div>
              <button
                className="hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3] text-white bg-slate-400 rounded-[100%]  p-2 flex justify-center items-center"
                onClick={() => {
                  setIndex(
                    check_index(
                      Math.min(...people.map((p) => p.id)),
                      Math.max(...people.map((p) => p.id)),
                      index,
                      "add",
                    ),
                  );
                }}
              >
                <FaChevronRight />
              </button>
            </div>
          );
        })}
        <div className="mb-3 dot-contaienr absolute bottom-0 left-[45%]  flex gap-2">
          {people.map((p) => {
            return (
              <div className={`w-2 h-2 bg-white rounded-lg duration-500 transition-all ease-in-out hover:cursor-pointer ${p.id === index ? "w-5" : ""}`}
              onClick={() => {
                setIndex(p.id);
              }}>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Comments;
