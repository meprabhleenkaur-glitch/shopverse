import { createContext, useState, useEffect } from 'react'

export const CartContext = createContext()

export function CartProvider(props) {
  const [cart, setCart] = useState([])

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  function addToCart(product) {
    setCart([...cart, product])
    console.log("Added to cart:", product.title)
  }

  function removeFromCart(productId) {
    const updatedCart = cart.filter(function (item) {
      return item.id !== productId
    })
    setCart(updatedCart)
  }

  function clearCart() {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart }}
    >
      {props.children}
    </CartContext.Provider>
  )
}