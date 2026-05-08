import React, { use, useState } from "react";

function Categories({ filteredItems, unique }) {
  const [cur, setCur] = useState("همه");

  const handle_change = (text) => {
    console.log(`text passed is :  ${text}`);
  };

  return (
    <div className="btn-contaienr">
      <button onClick={() => filteredItems("همه")}>همه</button>
      {unique.map((u, index) => {
        return (
          <button
            className="btn-cat"
            onClick={() => (filteredItems(u), handle_change(u))}
          >
            {u}
          </button>
        );
      })}
    </div>
  );
}

export default Categories;
