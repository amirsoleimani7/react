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
  const [current_person, setCurrentPerson] = useState({});

  useEffect(() => {
    const next_p = people.find((o) => o.id === index);
    setCurrentPerson(next_p);
  }, [index]);

  setTimeout(() => {
    setIndex(
      check_index(
        Math.min(...people.map((p) => p.id)),
        Math.max(...people.map((p) => p.id)),
        index,
        "add",
      )
    );
  }, 2000);
  
  return (
    <div className="w-full h-[100%] rounded-lg bg-slate-600 border-cyan-400 border-[1px]">
      <div className="flex items-center justify-center p-[1rem]">
        <button
          className="h-[20px] hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]"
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
            src={current_person.image}
            alt={current_person.name}
            className="rounded-[100%] w-[150px] border-cyan-600 border-[2px] aspect-square object-cover"
          />
          <h3 className="text-xl font-[500]">{current_person.name}</h3>
          <p className="text-sm">{current_person.title}</p>
          <p className="text-center mt-3">{current_person.quote}</p>
        </div>
        <button
          className="h-[20px] hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]"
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
    </div>
  );
}

export default Comments;
