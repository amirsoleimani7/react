import React from "react";

function Filter() {
  return (
    <div className="border rounded-lg w-[300px] h-screen max-md:hidden p-2">
      <div className="flex justify-around mt-4">
        <p>فیلترها</p>
        <button
          className="text-sm"
          style={{
            color: "red",
          }}
        >
          حذف فیلترها
        </button>
      </div>
      <div>
        <select
          name="price"
          id=""
          className="flex  mt-2 bg-transparent  w-full border-none rounded-lg  *:border-none"
        >
            
          <option value="something">جیچ</option>
          <option value="something">something</option>
          <option value="sometihng else">something else</option>
        </select>
      </div>
    </div>
  );
}

export default Filter;
