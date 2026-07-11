import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="page-container">
      <div className="hero-section">
        <h1>Welcome to ShopVerse</h1>
        <p>Discover the latest fashion and lifestyle products, all in one place.</p>

        <Link to="/shop" className="btn-primary">
          Shop Now
        </Link>
      </div>
    </div>
  )
}

export default Home