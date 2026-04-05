import data from "./data";
import { useState } from "react";
import React from "react";
import { AiOutlineSearch } from "react-icons/ai";

function App() {
  const [text, setText] = useState([]);
  const [count, setCount] = useState(0);

  const handleSumbit = (e) => {
    e.preventDefault();
    console.log(count);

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
          onChange={(e) => setCount(e.target.value)}
          min={0}
        ></input>
        <button>
          {" "}
          <AiOutlineSearch />
        </button>
      </form>
      <article className="lorem-text">
        {text &&
          text.map((item) => {
            return <p>{item}</p>;
          })}
      </article>
    </div>
  );
}

export default App;
