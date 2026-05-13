import { VscGitStashApply } from "react-icons/vsc";
import ProgressBar from "./ProgressBar";
import ShowData from "./ShowData";
import { use, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import {Link} from 'react-router-dom'

function FileUpload() {

  const [percent, setPercent] = useState(0);
  
  
  const notif = (is_error, text_error) => {
    if (is_error) {
      toast.error(text_error);
    } else {
      toast.success(text_error);
    }
  };

  const [file, setFile] = useState("");
  const [filename, setFileName] = useState("");

  const handleChange = (e) => {
    setFile(e.target.files[0]);
    setFileName(e.target.files[0].name);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", file);
    axios
      .post("http://127.0.0.1:8000/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress : progressEvent => {
          setPercent(
            parseInt(Math.round((progressEvent.loaded * 100 / progressEvent.total)))
          )
          setTimeout(() => setPercent(0),10000);
        } 
      })
      .then((res) => {
        notif(false, res.data.message);
      })

      .catch((res) => {
        notif(true, res.data.message);
      });
  };

  return (
    <div className="flex flex-col w-[500px] h-[600px] bg-slate-500 rounded-lg ">
      <Toaster />
      <form onSubmit={handleSubmit}>
        <div className="form-group gap-2 flex-col flex items-center mt-0  bg-red-50 px-2 py-2 rounded-t-lg">
          <div className="container flex items-center justify-between">
            <input name="image" type="file" onChange={handleChange} />
            <button
              type="submit"
              className="hover:cursor-pointer hover:border hover:scale-105 hover:border-sky-500 ease-in-out duration-200 bg-red-200 w-10 aspect-square rounded-lg flex justify-center items-center "
            >
              <VscGitStashApply />
            </button>
          </div>
          <ProgressBar per={percent}/>
        </div>
      </form>
      <Link to="/gallery">show pics</Link>
    </div>
  );
}

export default FileUpload;
