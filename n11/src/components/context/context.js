import React, { useContext, useState } from "react";


const AppContext = React.createContext();


const AppProvider = ({children}) => {
    
    const [list, setList] = useState([{}]);
    
    function addBook({BookName, BookAuthor, BookNum}){
        
        // making a new item 
        const new_item = {
            name: BookName,
            author: BookAuthor,
            num: BookNum
        }
        
        setList([...list, new_item]);
    }
    
    return <AppContext.Provider value={{list}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
