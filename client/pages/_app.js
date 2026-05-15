import '../styles/globals.css'
import { AuthProvider } from '../lib/auth'
import { Toaster } from 'react-hot-toast'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import PageLoader from '../components/PageLoader'

export default function App({ Component, pageProps }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    let timeoutId = null

    const startLoader = () => {
      setLoading(true)
      if (timeoutId) clearTimeout(timeoutId)
      timeoutId = window.setTimeout(() => setLoading(false), 800)
    }

    const stopLoader = () => {
      if (timeoutId) clearTimeout(timeoutId)
      setLoading(false)
    }

    const clickListener = (event) => {
      const target = event.target.closest('a, button')
      if (!target) return
      startLoader()
    }

    router.events.on('routeChangeStart', startLoader)
    router.events.on('routeChangeComplete', stopLoader)
    router.events.on('routeChangeError', stopLoader)
    document.addEventListener('click', clickListener)

    return () => {
      router.events.off('routeChangeStart', startLoader)
      router.events.off('routeChangeComplete', stopLoader)
      router.events.off('routeChangeError', stopLoader)
      document.removeEventListener('click', clickListener)
      if (timeoutId) clearTimeout(timeoutId)
    }
  }, [router.events])

  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{
        style: { fontFamily: 'DM Sans, sans-serif', fontSize: '14px' },
        success: { iconTheme: { primary: '#0D3B6E', secondary: '#fff' } },
      }} />
      <PageLoader active={loading} />
      <Component {...pageProps} />
    </AuthProvider>
  )
}
