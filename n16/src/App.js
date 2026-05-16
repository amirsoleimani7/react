import Comments from "./components/Comments";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa";

function App() {
  return (
    <div className="flex justify-center items-center  w-full h-[100vh] bg-slate-800 p-[1rem]">
      <div className="flex flex-col gap-2 w-[500px] rounded-lg p-2">
        <h1 className="text-white text-center text-xl font-medium mt-[2%]">
          Customer Comments
        </h1>
        <div className="w-[25%] h-[2px] bg-white mr-auto ml-auto mt-[1rem] hover:scale-110 hover:cursor-pointer hover:h-[3px] ease-in-out duration-200 rounded-lg  "></div>
        <Comments />
      </div>
    </div>
  );
}

export default App;
