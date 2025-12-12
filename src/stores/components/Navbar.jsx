




import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'


const Navbar = () => {
  const { cartItems } = useCart();

  return (
    <>
      <div className="navSection">
        <div className="title">
          <h2>E-Mart</h2>
        </div>
        <div className="search">
          <input type="text" placeholder='Search...' />
        </div>
        <div className="user">
          <div className="user-detail">SignIn/SignUp</div>
          <Link to="/cart">
            <div className="cart">Cart
              <span>
                {cartItems.length }
              </span>
            </div>
          </Link>
          
        </div>
      </div>
      <div>
        <div className="subMenu">
          <ul>
            <li><Link to="/mobiles">Mobiles</Link></li>
            <li><Link to="/ac">Ac</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/computers">Computers</Link></li>
            <li><Link to="/fridge">Fridge</Link></li>
            <li><Link to="/furniture">Furniture</Link></li>
            <li><Link to="/kitchen">Kitchen</Link></li>
            <li><Link to="/woman">Woman</Link></li>
            <li><Link to="/proData">ProData</Link></li>
            <li><Link to="/watch">Watch</Link></li>
            <li><Link to="/men">Men</Link></li>
            <li><Link to="/speaker">Speaker</Link></li>
            <li><Link to="/tv">Tv</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default Navbar