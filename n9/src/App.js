import { useState } from "react";

function App() {
  
  const [is_active, setActive] = useState(false);  
  console.log(`state is :  ${is_active}`);
  
  return (
    
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="nav">
            <ul>
              <li>خانه</li>
              <li>درباره ما</li>
              <li>تماس با ما</li>
            </ul>
            <label className="switch">
              <input
                onChange={() => setActive(!is_active)}
                type="checkbox"
                checked={is_active}
              />              
              
              <span className={`slider round`}></span>
            </label>
          </div>
        </div>
      </header>

      <div className="content">
        <div className="container">
          <h1>{is_active ? "دارک مود فعال شده و فضا خاموشه" : "لایت مود فعال شده و فضا روشنه"}</h1>
          <p>{is_active ? "این دارک‌مود است و صفحه سیاه است" : "این لایت‌مود است و صفحه سفید است"}</p>
        </div>
        <div className="card">
          <div className="card-item">
            <img src="image/1.jpg" alt="" />
            <h2>کارت اول</h2>
            <p>این کارت اول است</p>
          </div>

          <div className="card-item">
            <img src="image/2.jpg" alt="" />
            <h2>کارت دوم</h2>
            <p>این کارت دوم است</p>
          </div>

          <div className="card-item">
            <img src="image/3.jpg" alt="" />
            <h2>کارت سوم</h2>
            <p>این کارت سوم است</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
