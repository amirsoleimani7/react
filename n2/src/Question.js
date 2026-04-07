import React, { useState } from "react";
import {AiOutlineMinus, AiOutlinePlus} from 'react-icons/ai'


function Question({tilte, info}) {

     const [showInfo , setShowInfo] = useState(false);
     const [icon , setIcon] = useState(AiOutlinePlus);
     
 
     const handleClick = () => {
          if (showInfo === false) {
               setShowInfo(true);
               setIcon(AiOutlineMinus);
          } 
          else {
               setShowInfo(false);
               setIcon(AiOutlinePlus);
          }
     }

     
     return (
     <div className="question">
          <header>
               <h4>{tilte}</h4>
               <button onClick={handleClick}>{icon}</button>
          </header>
          {
               showInfo && <p>{info}</p>
          }
     </div>
     )
}

export default Question