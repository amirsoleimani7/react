import React, { useContext, useState } from "react";

const AppContext = React.createContext();

const AppProvider = ({ children }) => {
  const [cart_items, setCartItems] = useState([]);

  const handle_cart_items = (product, operation) => {
    // handle the first product
    if (product.amount === undefined) {
      product["amount"] = 1;
    }

    if (operation === "add") {
      const find_item = cart_items.find((c) => (c.id === product.id));
      if (find_item !== undefined) {
        setCartItems(
          cart_items.map((c) =>
            c.id === product.id ? { ...c, amount: c.amount + 1 } : c,
          ),
        );
      } else {
        setCartItems((prev_items) => [...prev_items, product]);
        return true;
      }
    }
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
