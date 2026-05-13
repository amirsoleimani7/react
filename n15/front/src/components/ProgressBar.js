import react from "react";
import propType from "prop-types";

function ProgressBar({ per }) {
  return (
    <div
      className={`progess-bar ease-in-out duration-200  self-start w-[${per}%] bg-green-600 h-3 rounded-lg`}
    ></div>
  );
}

ProgressBar.prototype = {
  per: propType.number.isRequired,
};

export default ProgressBar;

