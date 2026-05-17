import React, { useState } from "react";
import { LuEyeClosed, LuEye } from "react-icons/lu";
import Checker from "./Checker";

function Pass() {
  const [is_showen, setIsShowen] = useState(false);
  const [password, setPassword] = useState("");
  return (
    <div>
      <div className="max-w-[400px]  flex justify-between items-center p-2 border-[2px] border-gray-600 rounded-lg focus-within:border-l-[4px] focus-within:shadow-lg duration-200 ease-in-out transition-all">
        <input
          type={`${is_showen ? "password" : "text"}`}
          name="pass"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
          placeholder="something"
          className="border-none focus:outline-none px-1 w-full"
        />
        <button
          className="rounded-3xl bg-gray-600 p-2 transition-all duration-200 ease-in-out hover:rounded-lg active:scale-105 hover:bg-slate-400"
          onClick={() => {
            setIsShowen(!is_showen);
          }}
        >
          {is_showen ? <LuEyeClosed /> : <LuEye />}
        </button>
      </div>
      <Checker pass={password} />
    </div>
  );
}

export default Pass;
