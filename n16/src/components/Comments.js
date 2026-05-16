import React, { useState } from "react";
import people from "../data.js";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";


// for index bounds 
function check_index(first, last, current_num, operator) {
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
}


function Comments() {
  const [index, setIndex] = useState(0);
  console.log(`index is : ${index}`);

  const [test_person, settestPerson] = useState({
    image: "./images/1.jpg",
    name: "Romano Ranieri",
    title: "Construction Engineer",
    quote:
      "Lorem Ipsum is dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
  });

  return (
    <div className="w-full h-[100%] rounded-lg bg-slate-600 border-cyan-400 border-[1px]">
      <div className="flex items-center justify-center p-[1rem]">
        <button
          className="h-[20px] hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]"
          onClick={() => {
            setIndex(check_index(1, 3, index, "remove"));
          }}
        >
          <FaChevronLeft />
        </button>
        <div className="text-white user-container flex items-center flex-col">
          <img
            src={test_person.image}
            alt={test_person.name}
            className="rounded-[100%] w-[150px] border-cyan-600 border-[2px] aspect-square"
          />
          <h3 className="text-xl font-[500]">{test_person.name}</h3>
          <p className="text-sm">{test_person.title}</p>
          <p className="text-center mt-3">{test_person.quote}</p>
        </div>
        <button
          className="h-[20px] hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]"
          onClick={() => {
            setIndex(check_index(1, 3, index, "add"));
          }}
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}

export default Comments;
