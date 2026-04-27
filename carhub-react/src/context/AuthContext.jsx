import { jwtDecode } from "jwt-decode"
import { createContext, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem("isLoggedIn"))
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken")
    const storedUser = localStorage.getItem("user")
    setIsLoggedIn(localStorage.getItem("isLoggedIn"))

    if (accessToken && storedUser) {
      try {
        const decodedToken = jwtDecode(accessToken)
        if (decodedToken.exp * 1000 > Date.now()) {
          setIsLoggedIn(true)
          setUser(JSON.parse(storedUser))
        } else {
          handleLogout()
        }
      } catch (error) {
        console.error("Error decoding token:", error)
        handleLogout()
      }
    }
  }, [])

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login")
    }
  }, [isLoggedIn, navigate])

  const login = (userData) => {
    localStorage.setItem("accessToken", userData.access_token)
    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("isLoggedIn", true)
    setIsLoggedIn(true)
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("user")
    localStorage.removeItem("isLoggedIn")

    setIsLoggedIn(false)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout: handleLogout, setIsLoggedIn, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}