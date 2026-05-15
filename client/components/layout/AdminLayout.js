import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '../../lib/auth'
import { useEffect } from 'react'
import LogoMark from '../LogoMark'

const NAV = [
  { label: 'Overview', href: '/admin', icon: '📊', section: 'Overview' },
  { label: 'Clients', href: '/admin/clients', icon: '👥', section: 'Overview' },
  { label: 'Leads', href: '/admin/leads', icon: '💡', section: 'Overview' },
  { label: 'Projects', href: '/admin/projects', icon: '🏗️', section: 'Engineering' },
  { label: 'SPOF Checker', href: '/admin/spof', icon: '⚠️', section: 'Engineering' },
  { label: 'Staff', href: '/admin/staff', icon: '👨‍💼', section: 'Admin' },
]

export default function AdminLayout({ children, title }) {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.push('/auth/login')
  }, [user, loading])

  if (loading || !user) return null

  const sections = [...new Set(NAV.map(n => n.section))]

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col" style={{ background: '#FF8C00' }}>
        <div className="p-5 border-b border-white/10">
          <LogoMark color="#fff" dotColor="#FFF3E0" width={120} height={42} />
          <div className="text-white/40 text-xs mt-0.5">Admin Portal</div>
        </div>

        <nav className="flex-1 p-3 overflow-y-auto">
          {sections.map(section => (
            <div key={section} className="mb-4">
              <p className="text-white/60 text-xs font-black uppercase tracking-widest px-2 mb-1">{section}</p>
              {NAV.filter(n => n.section === section).map(n => {
                const active = router.pathname === n.href
                return (
                  <Link key={n.href} href={n.href}
                    className={`sidebar-link text-white hover:bg-white/10 ${active ? 'active bg-white/20' : ''}`}>
                    <span className="text-base w-5 text-center">{n.icon}</span>
                    <span className="font-medium">{n.label}</span>
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-2 px-2 py-2 mb-1">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>
              {user.username?.[0]?.toUpperCase()}
            </div>
            <div className="text-white text-xs font-bold truncate">{user.username}</div>
          </div>
          <button onClick={logout} className="w-full text-left sidebar-link text-xs text-white hover:bg-white/10">
            <span>🚪</span><span>Sign Out</span>
          </button>
          <Link href="/" className="w-full text-left sidebar-link text-xs text-white hover:bg-white/10">
            <span>🌐</span><span>View Website</span>
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-7">
          {title && (
            <div className="mb-6">
              <h1 className="font-display font-bold text-2xl" style={{ color: '#FF8C00' }}>{title}</h1>
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  )
}
