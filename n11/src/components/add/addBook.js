import React from "react";
import {useGlobalContext} from "../context/context"
import "./addBook.css"


function AddBook(){
    
    const handle = useGlobalContext();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // book adding implmentation
        console.log(`we are in handle submit`);        
    }


    return (
        <>
            <div className={`container-add ${handle.pageIndex == "add" ? "" : "close"}`}>
                <form className="form-section" onSubmit={handleSubmit}>

                    <label htmlFor="bookName">نام کتاب : </label>
                    <input 
                        type="text"
                        name="bookName"
                        placeholder="نام کتاب"
                        
                    />

                    <label htmlFor="bookAuthor">نویسنده کتاب : </label>                    
                    <input 
                        type="text" 
                        name="bookAuthor"
                        placeholder="نویسنده کتاب"
                    />

                    <label htmlFor="bookNumber">شماره کتاب : </label>                    
                    <input  
                        type="text"
                        name="bookNumber"
                        placeholder="شماره کتاب"
                    />   
                    
                    <button type="submit">اضافه کردن</button>
                </form>

            </div>
        </>
    )

}


export default AddBook;