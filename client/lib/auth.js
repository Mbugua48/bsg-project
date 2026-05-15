import { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { authAPI } from './api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('bsg_access_token')
    const savedUser = localStorage.getItem('bsg_user')
    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const res = await authAPI.login(username, password)
    // SimpleJWT returns { access, refresh }. We store the access token for the interceptor.
    const { access } = res.data
    
    localStorage.setItem('bsg_access_token', access)
    const userData = { username }
    localStorage.setItem('bsg_user', JSON.stringify(userData))
    
    setUser(userData)
    // Redirect to the admin dashboard after successfully setting state
    await router.push('/admin')
  }

  const logout = () => {
    localStorage.removeItem('bsg_access_token')
    localStorage.removeItem('bsg_user')
    setUser(null)
    router.push('/auth/login')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
