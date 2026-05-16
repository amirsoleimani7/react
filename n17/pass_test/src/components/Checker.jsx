import React, { useEffect, useState } from "react";
import zxcvbn from "zxcvbn";

const text_gen  = (score) =>  {
    switch(score) {
            case 0 : return 'very weak'; 
            case 1 : return 'weak'; 
            case 2 : return 'fair'; 
            case 3 : return 'strong';
            case 4 : return 'very strong';
            default: return 'something else';
        }
}


function Checker({ pass }) {
    
    const [strength ,setStrength] = useState(0);
    const [s_text, setS_text] = useState('weak');

    
    
    useEffect(() => {
       setStrength(zxcvbn(pass).score); 
        setS_text(text_gen(strength));
    },[pass])


    return (
    <>
      <div className="ml-0 h-2 w-[10%] bg-gradient-to-r from-red-900 to-green-800  rounded-lg mt-1">
        {" "}
      </div>
      <p className="text-sm font-bold ml-1">{s_text}</p>
    </>
  );
}

export default Checker;
