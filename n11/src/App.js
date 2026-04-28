import { useState, useEffect } from "react";
import { Icon } from "react-icons-kit";
import { trash } from "react-icons-kit/feather/trash";
import Sidebar from "./components/sidebar/Sidebar";
import AddBook from "./components/add/addBook";
import ShowBooks from "./components/home/showBooks";
import Recive from "./components/recive/Recive";

function App() {
  return (
    <div className="main">
      <Sidebar />
      <ShowBooks />
      <AddBook />
      
    </div>
  );
}


export default App;
