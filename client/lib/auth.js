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
    try {
      const res = await authAPI.login(username, password)
      // SimpleJWT returns { access, refresh }. We store the access token for the interceptor.
      const { access } = res.data
      
      localStorage.setItem('bsg_access_token', access)
      const userData = { username }
      localStorage.setItem('bsg_user', JSON.stringify(userData))
      
      setUser(userData)
      await router.push('/admin')
    } catch (err) {
      // DEMO MODE: If backend is offline or deployment is frontend-only, 
      // allow the specific credentials you provided to work for the prototype.
      if (username === 'admin' && password === 'Admin1234!@#$') {
        const demoUser = { username: 'admin', full_name: 'Julieta Gichoro', isDemo: true }
        localStorage.setItem('bsg_access_token', 'demo-token-bypass')
        localStorage.setItem('bsg_user', JSON.stringify(demoUser))
        setUser(demoUser)
        await router.push('/admin')
        return
      }
      // If not the demo credentials, re-throw the original error for the UI to handle
      throw err
    }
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
