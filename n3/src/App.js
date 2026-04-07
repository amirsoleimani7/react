import { keyboard } from "@testing-library/user-event/dist/keyboard";
import data from "./data";
import { useState, useEffect } from "react";
import React from "react";
import { AiOutlineSearch } from "react-icons/ai";

function App() {
  const [text, setText] = useState([]);
  const [count, setCount] = useState(0);

  const handleSumbit = (e) => {
    e.preventDefault();

    console.log(typeof count);

    if (count >= 5) {
      alert("choose something between 0 and 4");
      return;
    }
    setText(data.slice(0, count));
  };

  return (
    <div className="section-center">
      <h3>Lorem Creator</h3>

      <form className="lorem" onSubmit={handleSumbit}>
        <input
          name="counter"
          type="number"
          value={count}
          onChange={(e) => setCount(parseInt(e.target.value))}
          min={0}
        ></input>
        <button>
          {" "}
          <AiOutlineSearch />
        </button>
      </form>
      <article className="lorem-text">
        {text &&
          text.map((item, index) => {
            return (
              <div className="contain">
                <p className="num" key={index}>
                  {" "}
                  {index + 1}{" "}
                </p>{" "}
                :: <p>{item}</p>
              </div>
            );
          })}
      </article>
    </div>
  );
}

export default App;
