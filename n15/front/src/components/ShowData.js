import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

function ShowData() {
  const [data, setData] = useState([]);
  console.log(data);

  useEffect(() => { 
    axios.get("http://127.0.0.1:8000/api/upload-data").then((res) => {
      setData(res.data);
    });
  }, []);

  return (
    <>
      <button className="btn bg-slate-700 hover:border-2 hover:border-sky-700 ">
        <Link to="/">home</Link>
      </button>
      <div className="h-full w-full scroll-smooth overflow-auto  p-2 grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-1">
        {data &&
          data.map((d, index) => {
            return (
              <div key={d.id} className="item h-full object-cover overflow-clip flex items-center aspect-square  bg-white rounded-lg">
                <img
                  src={`http://127.0.0.1:8000/back/images/${d.image}`}
                  alt="some thing"
                />
              </div>
            );
          })}
      </div>
    </>
  );
}

export default ShowData;
