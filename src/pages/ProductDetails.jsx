import { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import { CartContext } from '../context/CartContext'

function ProductDetails() {
  const params = useParams()

  const [product, setProduct] = useState(null)

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState("")

  const cartData = useContext(CartContext)

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${params.id}`)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Product not found")
        }
        return response.json()
      })
      .then(function (data) {
        setProduct(data)
        setLoading(false)
      })
      .catch(function (err) {
        setError(err.message)
        setLoading(false)
      })
  }, [params.id])

  if (loading) {
    return <Loader />
  }

  if (error) {
    return (
      <div className="page-container">
        <p>Error: {error}</p>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="product-details-card">
        <img src={product.thumbnail} alt={product.title} />

        <div className="product-details-info">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <p className="product-price">${product.price}</p>

          <button
            className="btn-primary"
            onClick={function () {
              cartData.addToCart(product)
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails