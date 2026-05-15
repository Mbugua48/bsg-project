import Head from 'next/head'
import { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { dashboardAPI, projectsAPI, leadsAPI } from '../../lib/api'

const SCORE_LABEL = (s) => s >= 80 ? 'Hot' : s >= 60 ? 'Warm' : 'Cold'
const SCORE_STYLE = (s) => s >= 80
  ? 'badge badge-red'
  : s >= 60 ? 'badge badge-orange' : 'badge badge-gray'

const STATUS_STYLE = {
  planning: 'badge badge-gray',
  design: 'badge badge-orange',
  commissioning: 'badge badge-blue',
  completed: 'badge badge-green',
  on_hold: 'badge badge-gray',
}

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState(null)
  const [projects, setProjects] = useState([])
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      dashboardAPI.getOverview(),
      projectsAPI.list(),
      leadsAPI.list(),
    ]).then(([m, p, l]) => {
      setMetrics(m.data)
      setProjects(p.data.results || p.data)
      setLeads(l.data.results || l.data)
    }).catch(() => {
      // Fallback for Demo Mode if backend is unreachable
      if (localStorage.getItem('bsg_access_token') === 'demo-token-bypass') {
        setMetrics({
          total_clients: 15, active_projects: 12, risk_flagged_projects: 2,
          leads_this_month: 8, completion_rate: 94, residential_count: 5
        })
        setProjects([
          { id: 1, title: 'Riverside Luxury Villas', client_name: 'Fairview Estate', status: 'design', progress_percent: 65, is_risk_flagged: false },
          { id: 2, title: 'Nairobi Office Tower', client_name: 'Westlands LLC', status: 'planning', progress_percent: 20, is_risk_flagged: true }
        ])
        setLeads([
          { id: 1, first_name: 'James', last_name: 'Kariuki', company: 'DevCo Properties', service_interest: 'me_design', score: 87 },
          { id: 2, first_name: 'Amina', last_name: 'Hassan', company: 'Fairview Estate', service_interest: 'residential', score: 72 }
        ])
      }
    })
      .finally(() => setLoading(false))
  }, [])

  const METRIC_CARDS = metrics ? [
    { icon: '👥', val: metrics.total_clients, label: 'Total Clients', badge: '↑ Growing' },
    { icon: '🏗️', val: metrics.active_projects, label: 'Active Projects', badge: `${metrics.risk_flagged_projects} at risk`, warn: metrics.risk_flagged_projects > 0 },
    { icon: '💡', val: metrics.leads_this_month, label: 'Leads This Month', badge: 'New' },
    { icon: '✅', val: `${metrics.completion_rate}%`, label: 'Completion Rate', badge: 'All time' },
  ] : []

  if (loading) return (
    <AdminLayout title="Dashboard">
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-400">Loading dashboard...</div>
      </div>
    </AdminLayout>
  )

  return (
    <>
      <Head><title>Dashboard — BSG Admin</title></Head>
      <AdminLayout title="Dashboard">

        {/* Full-width Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          {METRIC_CARDS.map(c => (
            <div key={c.label} className="bsg-card flex flex-col justify-between min-h-[140px]">
              <div className="text-xl mb-2">{c.icon}</div>
              <div className="font-display font-bold text-3xl" style={{ color: '#FF8C00' }}>{c.val}</div>
              <div className="text-gray-500 text-xs font-bold uppercase tracking-wider mt-1">{c.label}</div>
              <div className={`text-xs font-semibold mt-2 inline-block px-2 py-0.5 rounded ${c.warn ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-700'}`}>
                {c.badge}
              </div>
            </div>
          ))}
        </div>

        {/* Project Split Breakdown */}
        <div className="bsg-card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold text-base" style={{ color: '#0D3B6E' }}>Project Sector Split</h3>
            <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#FF8C00]"></div> Residential</div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-primary"></div> Commercial</div>
            </div>
          </div>
          <div className="flex h-3 w-full rounded-full overflow-hidden bg-gray-100">
            <div 
              style={{ width: `${(metrics?.residential_count / metrics?.active_projects) * 100 || 0}%` }} 
              className="h-full bg-[#FF8C00] transition-all duration-1000" 
            />
            <div 
              style={{ width: `${((metrics?.active_projects - (metrics?.residential_count || 0)) / metrics?.active_projects) * 100 || 0}%` }} 
              className="h-full bg-blue-primary transition-all duration-1000" 
            />
          </div>
          <div className="flex justify-between mt-2 text-xs font-bold">
            <div className="text-[#FF8C00]">{metrics?.residential_count || 0} Residential Projects</div>
            <div className="text-blue-primary">{metrics ? (metrics.active_projects - (metrics.residential_count || 0)) : 0} Commercial Projects</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Active Projects */}
          <div className="bsg-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base" style={{ color: '#FF8C00' }}>Active Projects</h3>
              <a href="/admin/projects" className="text-xs text-orange-600 hover:underline">View all →</a>
            </div>
            <div className="overflow-x-auto">
            <table className="bsg-table">
              <thead><tr><th>Project</th><th>Status</th><th>Progress</th></tr></thead>
              <tbody>
                {projects.filter(p => p.status !== 'completed').slice(0, 5).map(p => (
                  <tr key={p.id}>
                    <td>
                      <div className="font-semibold text-xs text-gray-700 truncate max-w-[180px] lg:max-w-none">{p.title}</div>
                      <div className="text-gray-400 text-xs">{p.client_name}</div>
                    </td>
                    <td>
                      <span className={STATUS_STYLE[p.status] || 'badge badge-gray'}>{p.status}</span>
                      {p.is_risk_flagged && <span className="ml-1 text-red-500 text-xs font-bold">⚑</span>}
                    </td>
                    <td>
                      <div className="progress-bar w-16">
                        <div className="progress-bar-fill" style={{ width: `${p.progress_percent}%` }} />
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{p.progress_percent}%</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>

          {/* Recent Leads */}
          <div className="bsg-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-base" style={{ color: '#0D3B6E' }}>Recent Leads</h3>
              <a href="/admin/leads" className="text-xs text-blue-600 hover:underline">View all →</a>
            </div>
            <div className="overflow-x-auto">
            <table className="bsg-table">
              <thead><tr><th>Contact</th><th>Service</th><th>Score</th></tr></thead>
              <tbody>
                {leads.slice(0, 5).map(l => (
                  <tr key={l.id}>
                    <td>
                      <div className="font-semibold text-xs text-gray-700">{l.full_name || `${l.first_name} ${l.last_name}`}</div>
                      <div className="text-gray-400 text-xs">{l.company}</div>
                    </td>
                    <td><span className="text-xs text-gray-500">{l.service_interest?.replace('_', ' ')}</span></td>
                    <td>
                      <span className={SCORE_STYLE(l.score)}>{SCORE_LABEL(l.score)}</span>
                      <div className="text-xs text-gray-400 mt-0.5">{l.score}/100</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      </AdminLayout>
    </>
  )
}
