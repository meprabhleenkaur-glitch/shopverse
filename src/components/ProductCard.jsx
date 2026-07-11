import { Link } from 'react-router-dom'

function ProductCard(props) {
  return (
    <div className="product-card">
      <Link to={`/product/${props.product.id}`}>
        <img src={props.product.thumbnail} alt={props.product.title} />
        <h4>{props.product.title}</h4>
      </Link>

      <p className="product-price">${props.product.price}</p>

      <button
        className="btn-primary"
        onClick={function () {
          props.onAddToCart(props.product)
        }}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductCard