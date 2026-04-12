import { use, useState } from "react";

function App() {

  const [value, setValue] = useState("");
  const [result , setResult] = useState("");
  console.log(result);
  
  const fetchImage = () => {
    // unreachabale at this point (12 april 2026)
    fetch('someurl and then get the data ....')
    .then(res => res.json())
    .then(data => {
      setResult(data.results);
    })
  }

  return (
    <div>
        <div className="header">
          <span>جستجو</span>
          <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
          <button onClick={fetchImage}>ارسال</button>
        </div>
        <div className="gallery">
          {
            result && result.map((item) => {
              <img key={item.id}  src={item.urls.regualr} alt="" />
            })
          }
        </div>
    </div>
  );
}


export default App;
