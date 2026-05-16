import React from "react";

function PassChecker() {
    
  const handle_check = (e) => {
    const current_pass = e.currentTarget.value;  
  };
  
  
  return (
    <div className="w-[1000px]">
      <input type="text" name="pass" onChange={handle_check} placeholder="sometihng" />
    </div>
  );
}

export default PassChecker;
