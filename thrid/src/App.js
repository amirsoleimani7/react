import data from "./data.js";
import { useState } from "react";
import React from "react";
import { AiOutlineMinus, AiOutlinePlus, AiOutlineSearch } from "react-icons/ai";

function App() {
  const [lorems, setLorems] = useState(data);

  const handleClick = () => {
    return;
  };

  return (
    <div className="section-center">
      <h3>Lorem Creator</h3>

      <form className="lorem">
        <input type="number" min={0}></input>
        <button onClick={handleClick}>
          {" "}
          <AiOutlineSearch />
        </button>
      </form>
      <article className="lorem-text">
        <p>this is the lorem text</p>
      </article>
    </div>
  );
}

export default App;
