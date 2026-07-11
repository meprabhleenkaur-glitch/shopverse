import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { AuthContext } from '../context/AuthContext'

function Navbar() {
  const cartData = useContext(CartContext)

  const authData = useContext(AuthContext)

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo">
        ShopVerse
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>

        <Link to="/checkout" className="cart-icon-wrapper">
          Cart
          {cartData.cart.length > 0 && (
            <span className="cart-badge">{cartData.cart.length}</span>
          )}
        </Link>

        {authData.isLoggedIn ? (
          <button className="btn-secondary" onClick={authData.logout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn-secondary">
            Login
          </Link>
        )}
      </div>
    </div>
  )
}

export default Navbar