import React from "react";

function Filter() {
  return (
    <div className="border rounded-lg w-[300px] h-screen max-md:hidden p-6">
      <div className="flex justify-between">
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
        
      </div>
    </div>
  );
}

export default Filter;
