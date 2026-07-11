import { useState, useEffect, useContext } from 'react'
import Sidebar from '../components/Sidebar'
import ProductCard from '../components/ProductCard'
import Loader from '../components/Loader'
import { CartContext } from '../context/CartContext'

function Shop() {
  const [products, setProducts] = useState([])

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState("")

  const [selectedCategory, setSelectedCategory] = useState("all")

  const cartData = useContext(CartContext)

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=100")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Something went wrong fetching products")
        }
        return response.json()
      })
      .then(function (data) {
        setProducts(data.products)
        setLoading(false)
      })
      .catch(function (err) {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  function handleCategoryClick(category) {
    setSelectedCategory(category)
  }

  const filteredProducts = products.filter(function (product) {
    if (selectedCategory === "all") {
      return true
    }
    return product.category === selectedCategory
  })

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
      <h1>Shop</h1>

      <div className="shop-layout">
        <Sidebar
          selectedCategory={selectedCategory}
          onCategoryClick={handleCategoryClick}
        />

        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            filteredProducts.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={cartData.addToCart}
                />
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default Shop