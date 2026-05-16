import React, { useEffect, useState } from "react";
import people from "../data.js";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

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

  // Auto-advance slides every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) =>
        check_index(
          Math.min(...people.map((p) => p.id)),
          Math.max(...people.map((p) => p.id)),
          prevIndex,
          "add"
        )
      );
    }, 3000);

    // Cleanup timer when component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array - runs once on mount

  // Function to get slide position class
  const getSlidePosition = (currentId, slideId) => {
    if (currentId === slideId) {
      return "translate-x-0"; // Current slide - visible
    } else if (currentId < slideId) {
      return "translate-x-full"; // Next slides - hidden right
    } else {
      return "-translate-x-full"; // Previous slides - hidden left
    }
  };

  return (
    <div className="relative w-full h-[500px] rounded-lg bg-slate-600 overflow-hidden border-cyan-400 border-[1px]">
      {people.map((p) => {
        return (
          <div
            key={p.id}
            className={`
              absolute top-0 left-0 w-full h-full
              duration-500 ease-in-out 
              flex items-center justify-center 
              p-[1rem] transition-transform
              ${getSlidePosition(index, p.id)}
            `}
          >
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-2xl 
                         hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]
                         bg-black/50 rounded-full p-2 z-10"
              onClick={() => {
                setIndex((prevIndex) =>
                  check_index(
                    Math.min(...people.map((p) => p.id)),
                    Math.max(...people.map((p) => p.id)),
                    prevIndex,
                    "remove"
                  )
                );
              }}
            >
              <FaChevronLeft />
            </button>
            
            <div className="text-white user-container flex items-center flex-col max-w-md mx-auto">
              <img
                src={p.image}
                alt={p.name}
                className="rounded-full w-[150px] border-cyan-600 border-[2px] aspect-square object-cover"
              />
              <h3 className="text-xl font-[500] mt-4">{p.name}</h3>
              <p className="text-sm text-cyan-300">{p.title}</p>
              <p className="text-center mt-4 px-8">{p.quote}</p>
            </div>
            
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl
                         hover:cursor-pointer duration-200 ease-in-out hover:scale-[1.3]
                         bg-black/50 rounded-full p-2 z-10"
              onClick={() => {
                setIndex((prevIndex) =>
                  check_index(
                    Math.min(...people.map((p) => p.id)),
                    Math.max(...people.map((p) => p.id)),
                    prevIndex,
                    "add"
                  )
                );
              }}
            >
              <FaChevronRight />
            </button>
          </div>
        );
      })}
      
      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {people.map((p) => (
          <button
            key={p.id}
            onClick={() => setIndex(p.id)}
            className={`
              w-2 h-2 rounded-full transition-all duration-300
              ${index === p.id 
                ? 'bg-cyan-400 w-6' 
                : 'bg-white/50 hover:bg-white/75'
              }
            `}
          />
        ))}
      </div>
    </div>
  );
}

export default Comments;