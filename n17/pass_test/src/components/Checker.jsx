import React from "react";

function Checker({pass}){
    
    console.log(`pass from checkcr is : ${pass}`);
    return (
        <>
        <div className="h-2 bg-gradient-to-r from-red-900 to-green-800  rounded-lg mt-1"> </div>            
        <p className="text-sm font-bold ml-1">strong</p>
        </>
    )
}

export default Checker;
