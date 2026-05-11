import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { MdDone, MdDelete, MdUndo } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";
import "./list.css";

function List() {
  const notif = (is_error, text) => {
    if (is_error) {
      toast.error(text);
    } else {
      toast.success(text);
    }
  };

  const [datalist, setDatalist] = useState([]);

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
      notif(true, "Empty!");
    } else {
      const new_task = {
        task: current_task,
        is_done: false,
      };

      if (datalist.find((data) => data.task === new_task.task) === undefined) {
        setDatalist((prev) => [...prev, new_task]);
        notif(false, "Task Added!");
      } else {
        notif(true, "Duplicate!");
      }
    }
  };

  const handle_delete = (e) => {
    const { curDel } = e.currentTarget.dataset;
    const new_list = datalist.filter((data) => data.task !== curDel);
    setDatalist(new_list);
  };

  const handle_is_done = () => {};

  return (
    <div className="container">
      <Toaster />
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
        {datalist.map((data, index) => {
          return (
            <div className="item">
              <p className="desc"> {data.task}</p>
              <div className="btns">
                <button
                  onClick={handle_delete}
                  data-cur-del={data.task}
                  className="delete"
                >
                  <MdDelete />{" "}
                </button>
                <button onClick={handle_is_done} className="done">
                  <MdDone />{" "}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default List;
