import React from "react";
import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex h-screen w-full  justify-center items-center">
      <div className="flex justify-center gap-4 items-center flex-col bg-gray-300 w-[500px] h-[300px] border border-red-700 rounded-lg p-8">
        <div className="flex flex-col justify-center items-center">
            <div className="text-[100px] tracking-wide font-bold text-red-600">404</div>
            <p className="">!page not found</p>
        </div>
        <Link to={"/"}>
            <button className="h-[40px] px-2 rounded-lg bg-gray-400 border border-red-600">
                Back To Home
            </button>
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
