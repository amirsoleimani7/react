import { useState, useEffect } from "react";
import { Icon } from "react-icons-kit";
import { trash } from "react-icons-kit/feather/trash";
import Sidebar from "./components/sidebar/Sidebar";
import addBook from "./components/add/addBook";
import ShowBooks from "./components/home/showBooks";

function App() {
  return (
    <div className="main">
      <Sidebar />
      <ShowBooks />
      <addBook />
    </div>
  );
}


export default App;
