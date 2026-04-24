import React from "react";
import {useGlobalContext} from "../context/context"
import "./addBook.css"


function AddBook(){
    
    const handle = useGlobalContext();
    return (
        <>
            <div className={`container ${handle.pageIndex == "add" ? "" : "close"}`}>
                this is add book section
            </div>
        </>
    )

}


export default AddBook;