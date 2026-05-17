import React, { useEffect, useState } from "react";
import zxcvbn from "zxcvbn";

const text_color_gen = (score) => {
  switch (score) {
    case 0:
      return {
        text: "very weak",
        color: "red",
      };
    case 1:
      return {
        text: "weak",
        color: "orange",
      };
    case 2:
      return {
        text: "fair",
        color: "#FEBE10",
      };
    case 3:
      return {
        text: "strong",
        color: "green",
      };
    case 4:
      return {
        text: "very strong",
        color: "lightgreen",
      };
    default:
      return {
        text: "something else",
        color: "gray",
      };
  }
};

function Checker({ pass }) {
  const [strength, setStrength] = useState();
  const [s_text, setS_text] = useState("weak");

  useEffect(() => {
    setStrength(zxcvbn(pass).score);
    setS_text(text_color_gen(strength).text);
  }, [pass]);

  return (
    <>
      <div
        className={`duration-300 ease-in-out tranisition-all ml-0 h-2 rounded-lg mt-1`}
        style={{
          width: `${strength * 25}%`,
          backgroundColor: `${text_color_gen(strength).color}`,
        }}
      >
        {" "}
      </div>
      {pass ? (
        <p
          className="text-sm font-bold ml-1"
          style={{ color: text_color_gen(strength).color }}
        >
          {s_text}
        </p>
      ) : (
        <p></p>
      )}
    </>
  );
}

export default Checker;
