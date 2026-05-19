import React from "react";
import { FiShoppingCart } from "react-icons/fi";


function Cart() {
    
    return(
        <>
            <button className="w-[40px] h-full flex justify-center items-center">
                <FiShoppingCart/>                
                
            </button>
        </>
    )
}

export default Cart;
