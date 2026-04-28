import React, { useContext, useEffect, useState } from "react";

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
        
        const updated_list = ([...books,new_book]);
        setBook(updated_list);
        alert(`u added the book : ${new_book.bookName}`);    
        localStorage.setItem('books',JSON.stringify(updated_list));    
    }

    // deleting books
    const delete_book = (book_number, is_all) => {     
        if (is_all){
            setBook(books.splice(0, books.length));
            localStorage.setItem('books',JSON.stringify(books.splice(0, books.length)));    
        }   
        else{
            const list_with_deleted = books.filter(x => x.bookNumber !== book_number);
            setBook(list_with_deleted);
            localStorage.setItem('books',JSON.stringify(list_with_deleted));    
        }
    }

    
    return <AppContext.Provider value={{pageIndex, books, add_book, handle_page_index,delete_book}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
