import React, { useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaQuoteRight } from 'react-icons/fa';
import data from "./data"

function Reviews() {
     
     const [index ,setIndex] = useState(0);
     const {name , job , image , text} = data[index];
     const data_len = data.length;
     console.log(`index is : ${index}`);     

     const handlenext = () => {
          if ((index + 1) == data_len){
               setIndex(0)
          }
          else{
               setIndex(index + 1);
          }
     }
          
     const handleprev = () => {
          if ((index - 1) == -1){
               setIndex(data_len -1)
          }
          else{
               setIndex(index - 1);
          }     
     }
     
     const handlerandom = () => {
          const random_number = Math.floor(Math.random() * data_len);
          if (random_number === index){
               handlenext();
          }
          else {
               setIndex(random_number);
          }
     }
     
     return (
          <div className="reviews">
               <div className='profile-image'>
                    <FaQuoteRight size={24} className='react-quate'/>
                    <img src={image} alt="user's prfile image" />
               </div>
               <h3 className='name'>{name}</h3>
               <h4 className='job'>{job}</h4>
               <p className='text'>{text}</p>
               <div className='buttons'>
                    
                    <div className="wrapper">
                         <button onClick={handlerandom} className='random-select'>
                              رندوم
                         </button>
                         <div className='left-right'>
                              <button onClick={handlenext} className="right">
                                   <FaChevronRight/>
                              </button>
                              <button onClick={handleprev} className="left">
                                   <FaChevronLeft/>
                              </button>
                         </div>
                         
                    </div>
               </div>
          </div>
     )
}

export default Reviews;
