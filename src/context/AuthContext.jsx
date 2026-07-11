import { createContext, useState, useEffect } from 'react'

export const AuthContext = createContext()

export function AuthProvider(props) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const savedLogin = localStorage.getItem('isLoggedIn')
    if (savedLogin === 'true') {
      setIsLoggedIn(true)
    }
  }, [])

  function login() {
    setIsLoggedIn(true)
    localStorage.setItem('isLoggedIn', 'true')
    console.log("User logged in")
  }

  function logout() {
    setIsLoggedIn(false)
    localStorage.setItem('isLoggedIn', 'false')
    console.log("User logged out")
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout }}>
      {props.children}
    </AuthContext.Provider>
  )
}