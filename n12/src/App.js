import { use, useEffect, useState } from "react";

function App() {
  const [data, setData] = useState({
    width: "-10px",
    height: "-10px",
    transparency: "10px",
    color_exp: "10px",
    color: "black",
  });
  
  const [box, setBox] = useState(`${data.width} ${data.height} ${data.transparency} ${data.color_exp} ${data.color}`);


  useEffect(() => {
    setBox(`${data.width} ${data.height} ${data.transparency} ${data.color_exp} ${data.color}`);
  },[data])

  console.log(`box is : ${box}`);

  return (
    <div className="app">
      <div className="control">
        <div className="form-group">
          <label>طول افقی</label>
          <input
            type="range"
            min="-200"
            max="200"
            className="form-range"
            onChange={(e) => {
              setData({
                ...data,
                width: `${e.currentTarget.value}px`,
              });
            }}
          />
        </div>
        <div className="form-group">
          <label>طول عمودی</label>
          <input
            type="range"
            min="-200"
            max="200"
            className="form-range"
            onChange={(e) => {
              setData({
                ...data,
                height: `${e.currentTarget.value}px`,
              });
            }}
          />
        </div>
        <div className="form-group">
          <label>تاری</label>
          <input
            type="range"
            min="0"
            max="100"
            className="form-range"
            onChange={(e) => {
              setData({
                ...data,
                transparency: `${e.currentTarget.value}px`,
              });
            }}
          />
        </div>
        <div className="form-group">
          <label>گسترش رنگ</label>
          <input
            type="range"
            min="-100"
            max="50"
            className="form-range"
            onChange={(e) => {
              setData({
                ...data,
                color_exp: `${e.currentTarget.value}px`,
              });
            }}
          />
        </div>
        <div className="form-group">
          <label>رنگ</label>
          <input
            type="color"
            onChange={(e) => {
              setData({
                ...data,
                color: `${e.currentTarget.value}`,
              });
            }}
          />
        </div>
      </div>
      <div className="outpot">
        <div className="box" style={{boxShadow:box}}>
          <p>

            {
              `box-shadow : ${data.width} ${data.height} ${data.transparency} ${data.color_exp} ${data.color}`
            }
            
          </p>          
        </div>
      </div>
    </div>
  );
}

export default App;
