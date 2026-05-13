import FileUpload from "./components/FileUpload";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Content from "./Content";
import ShowData from "./components/ShowData";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ShowData />} />
        <Route path="/gallery" element={<Content />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
