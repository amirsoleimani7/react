import React, { useContext, useState } from "react";

const AppContext = React.createContext();

const AppProvider = ({children}) => {


    // handling page index stuff
    const [pageIndex, setPageIndex] = useState('home');
    const handle_page_index = (page) => {
        setPageIndex(page);
    }
    
    
    // adding book stuff 
    const [books, setBook] = useState([])
    
    const add_book = (name , author , number) => {
        const new_book = {
            bookName : name,
            bookAuthor : author,
            bookNumber : number
        }    

        const query_book = books.find(x => x.bookNumber === new_book.bookNumber);
        console.log(query_book);

        if (query_book !== undefined){
            alert("duplicate bookNumber was found!");
            
            return;
        }
    
        
        setBook([...books,new_book]);
        alert(`u added the book : ${new_book.bookName}`);    
    }

    


    

    return <AppContext.Provider value={{pageIndex, books, add_book, handle_page_index}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
