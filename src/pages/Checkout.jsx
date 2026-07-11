import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Checkout() {
  const cartData = useContext(CartContext)

  const navigate = useNavigate()

  let totalPrice = 0
  cartData.cart.forEach(function (item) {
    totalPrice = totalPrice + item.price
  })

  function handlePlaceOrder() {
    console.log("Order placed! Items:", cartData.cart)

    cartData.clearCart()

    navigate("/shop")
  }

  return (
    <div className="page-container">
      <div className="checkout-container">
        <h2>Checkout</h2>

        {cartData.cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div>
            {cartData.cart.map(function (item, index) {
              return (
                <div className="checkout-item" key={index}>
                  <span>{item.title}</span>
                  <span>${item.price}</span>
                </div>
              )
            })}

            <div className="checkout-item">
              <strong>Total</strong>
              <strong>${totalPrice}</strong>
            </div>

            <button className="btn-primary" onClick={handlePlaceOrder}>
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Checkout