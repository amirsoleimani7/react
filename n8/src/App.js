import React from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import { Bounce, Slide, Zoom, Flip } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css'

function App() {
  // using emailJS
  

  
  const sendEmail = (e) => {
    e.preventDefault();
    console.log("right before sending the email");

    emailjs
      .sendForm("service_id", "template_id", e.target, "user_id")
      .then((result) => {
        console.log(result);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
      
    toast.success("پیام ارسال شد", {
    position: "top-left",
    autoClose : 1500,  // in ms//
    theme : "light",
    draggable : true,
    closeOnClick : true,
    transition : Slide,
    rtl :true,
  });
};
  

  return (
    
    <div className="container">
      <ToastContainer />
      <h2 className="header">ارسال پیام به مدیریت</h2>
      <form onSubmit={sendEmail}>
        <div className="form-group">
          <input
            type="text"
            name="name"
            className="form-control"
            placeholder="نام شما"
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="email"
            className="form-control"
            placeholder="ایمیل شما"
          />
        </div>
        <div className="form-group">
          <textarea
            name="message"
            className="form-control"
            placeholder="پیام شما"
          ></textarea>
        </div>
        <div className="form-group">
          <input type="submit" className="btn" value="ارسال" />
        </div>
      </form>
    </div>
  );
}

export default App;
