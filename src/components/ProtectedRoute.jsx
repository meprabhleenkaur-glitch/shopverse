import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function ProtectedRoute(props) {
  const authData = useContext(AuthContext)

  if (!authData.isLoggedIn) {
    return <Navigate to="/login" />
  }

  return props.children
}

export default ProtectedRoute