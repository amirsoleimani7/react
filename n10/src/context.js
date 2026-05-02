import React, { useContext, useState } from "react";


const AppContext = React.createContext();


const AppProvider = ({children}) => {

    const [open, setOpen] = useState(false);

    const openSidebar = () => {
        setOpen(true);
    }

    const closeSidebar = () => {
        setOpen(false);
    }
    
    return <AppContext.Provider value={{open,openSidebar,closeSidebar}}>{children}</AppContext.Provider>
}

export const useGlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
 