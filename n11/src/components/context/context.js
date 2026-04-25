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
        setBook([...books,new_book]);
    }
    
    
    
    
    return <AppContext.Provider value={{pageIndex, books, add_book, handle_page_index}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
