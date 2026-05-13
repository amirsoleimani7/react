import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShowData from "./components/ShowData";
import FileUpload from "./components/FileUpload";

function Content() {
  return (
    <div className="App flex justify-center items-center h-screen size-full bg-zinc-500">
      <FileUpload></FileUpload>
    </div>
  );
}

export default Content;
