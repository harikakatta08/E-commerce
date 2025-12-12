import React from 'react'
import { useCart } from '../context/CartContext';

const UserCart = () => {
    const {cartItems,addToCart}=useCart();
  return (
    <div>
     {cartItems.map((item) => (
            <div className="cart-section">
                <div className="cart-image">
                    <img src={item.image} alt=""/>
                </div>
                <div className="cart-details">
                    <h3>{item.product}</h3>
                    <h2>{item.price}</h2>
                    <h2>{item.model}</h2>
                </div>
            </div>
     ))}
    </div>
  )
}

export default UserCart
