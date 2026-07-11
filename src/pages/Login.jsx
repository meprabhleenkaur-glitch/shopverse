import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function Login() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  const [showError, setShowError] = useState(false)

  const authData = useContext(AuthContext)

  const navigate = useNavigate()

  function submitForm(e) {
    e.preventDefault()

    if (username.trim() === "" || password.trim() === "") {
      setShowError(true)
      return
    }

    authData.login()

    navigate("/checkout")
  }

  return (
    <div className="page-container">
      <div className="login-container">
        <h2>Login to ShopVerse</h2>

        <form onSubmit={submitForm}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={function (e) { setUsername(e.target.value) }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={function (e) { setPassword(e.target.value) }}
          />

          {showError && (
            <p className="error-text">Please fill out both fields.</p>
          )}

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>
      </div>
    </div>
  )
}

export default Login