import React from "react";


function App() {
  return (
    <div className="container">
            <h2 className="header">ارسال پیام به مدیریت</h2>
            <form>
              <div className="form-group">
                <input type="text" name="name" className="form-control" placeholder="نام شما" />
              </div>
              <div className="form-group">
                <input type="text" name="email" className="form-control" placeholder="ایمیل شما" />
              </div>
              <div className="form-group">
                <textarea name="message"  className="form-control" placeholder="پیام شما"></textarea>
              </div>
              <div className="form-group">
                <input type="submit" className="btn" value="ارسال" />
              </div>
            </form>
          </div>
  );
}

export default App;
