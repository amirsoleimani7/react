import React, { useContext, useState } from "react";

const AppContext = React.createContext();

const AppProvider = ({children}) => {


    // handling page index stuff
    const [pageIndex, setPageIndex] = useState('home');
    const handle_page_index = (page) => {
        setPageIndex(page);
    }
    
    
    return <AppContext.Provider value={{pageIndex, handle_page_index}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
