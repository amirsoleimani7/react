import React, { useContext, useState } from "react";

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [cart_items, setCartItems] = useState([]);

  const handle_cart_items = (producst, operation) => {
    

  };

  return (
    <AppContext.Provider value={{ cart_items, handle_cart_items}}>
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
