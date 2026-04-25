import React from "react";
import {useGlobalContext} from "../context/context"
import "./addBook.css"

function form_check(name, author, number){
    if (name === "" || author === "" || number === ""){
        alert("empty field not allowed!");
        return false;
    }    
    return true;
}


function AddBook(){
        
    const handle = useGlobalContext();
    
    
    const handleSubmit = (e) => {
        e.preventDefault(); 

        // reading the names
        const formData = new FormData(e.target);
    
        const name = formData.get('bookName');
        const author = formData.get('bookAuthor');
        const number = formData.get('bookNumber');
        
        if (form_check(name,author,number)){
            // need to add here
            handle.add_book(name,author, number);
            alert(`u added the book : ${name}`);    
        }

        // cleaning up the fields
        e.target.reset();
    }
    
    return (
        <>
            <div className={`container-add ${handle.pageIndex == "add" ? "" : "close"}`}>
                <form className="form-section" onSubmit={handleSubmit}>
                    
                    <label htmlFor="bookName">نام کتاب : </label>
                    <input 
                        className="input-field"
                        type="text"
                        name="bookName"                        
                    />
                    
                    <label htmlFor="bookAuthor">نویسنده کتاب : </label>                    
                    <input 
                        className="input-field"
                        type="text" 
                        name="bookAuthor"
                    />

                    <label htmlFor="bookNumber">شماره کتاب : </label>                    
                    <input  
                        className="input-field"
                        type="number"
                        name="bookNumber"
                    />   
                    
                    <button type="submit">اضافه کردن</button>
                </form>

            </div>
        </>
    )

}


export default AddBook;