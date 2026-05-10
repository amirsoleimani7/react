import React, { useState } from "react";
import { IoIosAdd } from "react-icons/io";

import "./list.css";

function List() {
  const [formData, setFormdata] = useState({
    task: "",
  });

  const handleChange = (e) => {
    const { task, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      task: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const current_task = formData.task;

    if (current_task.length === 0) {
      console.log(`task is empty!`);
    } else {
      console.log(`current task is : ${current_task}`);
    }
  };

  return (
    <div className="container">
      <form action="" className="add-section" onSubmit={handleSubmit}>
        <div className="input-con">
          <input
            value={FormData.task}
            onChange={handleChange}
            name="task"
            type="text"
            placeholder=" "
          />
          <label className="placeholer">your task</label>
          <div className="border-mask"></div>
        </div>
        <button className="add" type="submit">
          <p>Add</p>
          <div className="icon">
            <IoIosAdd size={25} />
          </div>
        </button>
      </form>
      <div className="sep"></div>
    </div>
  );
}

export default List;
