import React from "react";
import Products from "./Products";
import Filter from "./Filter";
// TODO : producst needs sorting

function Layout() {
  return (
    <div className="flex px-[7%] max-2xl:px-2 mt-10 gap-4">
      <Filter />
      <Products />
    </div>
  );
}

export default Layout;
