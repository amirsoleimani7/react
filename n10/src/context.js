import React, { useContext } from "react";


const AppContext = React.createContext();


const AppProvider = ({children}) => {
    return <AppContext.Provider value="test">{children}</AppContext.Provider>
}

export const GlobalContext = () => {    
    return useContext(AppContext);  
}

export {AppContext,AppProvider};
 