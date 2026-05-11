import React, { useEffect, useReducer, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { MdDone, MdDelete, MdUndo, MdBackHand } from "react-icons/md";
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

  const [datalist, setDatalist] = useState(
    JSON.parse(localStorage.getItem("tasks")),
  );

  console.log(datalist);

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
    let useres = window.confirm("are u sure?");
    if (useres) {
      setDatalist(new_list);
    }
  };

  const handle_is_done = (e) => {
    const { query } = e.currentTarget.dataset;
    console.log(`query is : ${query}`);
    setDatalist((prev) =>
      prev.map((item) =>
        item.task === query ? { ...item, ["is_done"]: !item.is_done } : item,
      ),
    );
    setDatalist((prevItems) =>
      [...prevItems].sort((a, b) => b.is_done - a.is_done),
    );
  };
  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(datalist));
  }, [datalist]);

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
            <div className={`item ${data.is_done === true ? "done-item" : ""}`}>
              <p className={`desc ${data.is_done ? "revert" : ""}`}> {data.task}</p>
              <div className="btns">
                <button
                  onClick={handle_delete}
                  data-cur-del={data.task}
                  className="delete"
                >
                  <MdDelete />{" "}
                </button>
                <button
                  onClick={handle_is_done}
                  data-query={data.task}
                  className={`done ${data.is_done ? "revert" : ""}`}
                >
                  {data.is_done === true ? <MdUndo /> : <MdDone />}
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
