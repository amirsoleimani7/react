import { VscGitStashApply } from "react-icons/vsc";

function FileUpload() {
  return (
    <div className="flex flex-col w-[500px] h-[600px] bg-slate-500 rounded-lg ">
      <form>
        <div className="form-group gap-2 flex-col flex items-center mt-0  bg-red-50 px-2 py-2 rounded-t-lg">
          <div className="container flex items-center justify-between">
            <input name="input-file" type="file" />
            <button
              type="submit"
              className="hover:cursor-pointer hover:border hover:scale-105 hover:border-sky-500 ease-in-out duration-200 bg-red-200 w-10 aspect-square rounded-lg flex justify-center items-center "
            >
              <VscGitStashApply />
            </button>
          </div>
          <div className="progess-bar self-start w-[5%] bg-green-600 h-3 rounded-lg"></div>
        </div>
      </form>
      <div className="h- w-full scroll-smooth overflow-auto  p-2 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-1">
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
        <div className="item h-full object-contain flex items-center aspect-square  bg-white rounded-lg">
          <img src="/images/img1.png" alt="some thing" />
        </div>
      </div>
    </div>
  );
}

export default FileUpload;
