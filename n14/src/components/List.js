import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { MdDone, MdDelete, MdUndo } from "react-icons/md";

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
            <IoMdAdd size={25} />
          </div>
        </button>
      </form>
      <div className="sep"></div>
      <div className="items-list">
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
                <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>
        <div className="item">
          <p className="desc">the task</p>
          <div className="btns">
            <button className="delete">
              <MdDelete />{" "}
            </button>
            <button className="done">
              <MdDone />{" "}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default List;
