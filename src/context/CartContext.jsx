
import { use } from "react";
import { createContext } from "react";
import { useContext, useState } from "react";
import React from "react";
const CartContext = React.createContext();
 export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = React.useState([]);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  }
    const removeFromCart = (productId) => {
    setCartItems(cartItems.filter((item )=> item !== product));
}
return(
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
        {children}
    </CartContext.Provider>
)

}
export const useCart = () => {
    return useContext(CartContext);
}