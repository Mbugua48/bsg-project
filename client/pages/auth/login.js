import Head from 'next/head'
import { useState } from 'react'
import { useAuth } from '../../lib/auth'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function Login() {
  const { login } = useAuth()
  const [creds, setCreds] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(creds.username, creds.password)
      toast.success('Welcome back!')
    } catch {
      toast.error('Invalid username or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head><title>Staff Login — BSG</title></Head>
      <div className="min-h-screen flex" style={{ background: '#F4F5F7' }}>
        {/* Left panel */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 p-12"
          style={{ background: 'linear-gradient(135deg, #0D3B6E, #1A5FA8)' }}>
          <div className="font-display font-black text-2xl text-white">
            BSG<span style={{ color: '#E8630A' }}>.</span>
          </div>
          <div>
            <h1 className="font-display font-black text-5xl text-white leading-tight mb-6">
              Engineering<br/>Excellence<br/>Starts Here.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed">
              The BSG platform — managing projects, clients, and engineering workflows across East Africa.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[['120+', 'Projects'], ['40+', 'Engineers'], ['98%', 'Satisfaction'], ['15+', 'Years']].map(([n, l]) => (
              <div key={l} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <div className="font-display font-black text-2xl text-white">{n}</div>
                <div className="text-white/50 text-xs">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
            <div className="lg:hidden font-display font-black text-2xl mb-8" style={{ color: '#0D3B6E' }}>
              BSG<span style={{ color: '#E8630A' }}>.</span>
            </div>
            <h2 className="font-display font-bold text-2xl mb-1" style={{ color: '#0D3B6E' }}>Staff Login</h2>
            <p className="text-gray-400 text-sm mb-8">Sign in to access the BSG admin portal.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="bsg-label">Username</label>
                <input className="bsg-input" required autoFocus placeholder="admin"
                  value={creds.username} onChange={e => setCreds({ ...creds, username: e.target.value })} />
              </div>
              <div>
                <label className="bsg-label">Password</label>
                <input className="bsg-input" type="password" required placeholder="••••••••"
                  value={creds.password} onChange={e => setCreds({ ...creds, password: e.target.value })} />
              </div>
              <button type="submit" disabled={loading}
                className="w-full btn-primary py-3 text-base mt-2 disabled:opacity-60">
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>

            <div className="mt-6 p-4 rounded-xl border border-blue-100 text-xs text-gray-500"
              style={{ background: '#E8F1FB' }}>
              <span className="font-semibold text-blue-600">Demo credentials:</span><br />
              Username: <code className="font-mono">admin</code> · Password: <code className="font-mono">Admin@1234!</code>
            </div>

            <p className="mt-6 text-center text-sm text-gray-400">
              <Link href="/" className="hover:underline" style={{ color: '#0D3B6E' }}>← Back to website</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
