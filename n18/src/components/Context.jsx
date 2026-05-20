import React, { useContext,useState } from "react";

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [cart_items, setCartItems] = useState([
    
  ]);

  const handle_cart_items = (product, operation) => {
    if (operation === "add") {
      setCartItems((prev_items) => [...prev_items, product]);
      return true;
    }
    return false;
  };

  return (
    <AppContext.Provider value={{ cart_items, handle_cart_items }}>
      {children}
    </AppContext.Provider>
  );
};

export const useGlobalContext = () => {
  return useContext(AppContext);
};

export { AppContext, AppProvider };
