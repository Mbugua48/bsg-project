import Head from 'next/head'
import { useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'

const SPOF_ITEMS = [
  { id: 1, category: 'Power', item: 'Single utility power feed to building identified and documented' },
  { id: 2, category: 'Power', item: 'UPS system installed for critical loads (N+1 minimum)' },
  { id: 3, category: 'Power', item: 'Dual power paths from generator to critical panels' },
  { id: 4, category: 'Power', item: 'Battery runtime tested under full load' },
  { id: 5, category: 'Power', item: 'Fuel supply contract with guaranteed SLA' },
  { id: 6, category: 'Cooling', item: 'Cooling redundancy verified (N+1 CRAC units minimum)' },
  { id: 7, category: 'Cooling', item: 'Chiller plant redundancy confirmed' },
  { id: 8, category: 'Network', item: 'Single points in network infrastructure mapped and resolved' },
  { id: 9, category: 'Network', item: 'Dual ISP connectivity confirmed with failover tested' },
  { id: 10, category: 'Safety', item: 'Fire suppression system inspected and certified' },
  { id: 11, category: 'Safety', item: 'Manual bypass for critical UPS units available' },
  { id: 12, category: 'Operations', item: 'Remote monitoring system operational and tested' },
  { id: 13, category: 'Operations', item: 'Staff emergency shutdown procedure documented' },
  { id: 14, category: 'Operations', item: 'Maintenance schedule for all critical systems defined' },
]

const CATEGORIES = [...new Set(SPOF_ITEMS.map(i => i.category))]

export default function SpofPage() {
  const [checked, setChecked] = useState({})
  const [project, setProject] = useState('Gulf Data Center Phase II')

  const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }))
  const done = Object.values(checked).filter(Boolean).length
  const pct = Math.round((done / SPOF_ITEMS.length) * 100)

  return (
    <>
      <Head><title>SPOF Checker — BSG Admin</title></Head>
      <AdminLayout title="SPOF Checker">
        <div className="max-w-3xl">
          <div className="bsg-card mb-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-gray-400 mb-1">Project</p>
                <select className="bsg-input" style={{ width: 'auto', minWidth: '260px' }}
                  value={project} onChange={e => { setProject(e.target.value); setChecked({}) }}>
                  <option>Gulf Data Center Phase II</option>
                  <option>Safaricom Redundancy Audit</option>
                </select>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-3xl" style={{ color: '#0D3B6E' }}>{pct}%</div>
                <div className="text-xs text-gray-400">{done} / {SPOF_ITEMS.length} complete</div>
              </div>
            </div>
            <div className="progress-bar h-2.5">
              <div className="progress-bar-fill h-2.5" style={{
                width: `${pct}%`,
                background: pct === 100 ? '#2E7D32' : pct >= 70 ? '#1A5FA8' : '#E8630A'
              }} />
            </div>
          </div>

          {CATEGORIES.map(cat => (
            <div key={cat} className="bsg-card mb-4">
              <h3 className="font-display font-bold text-sm mb-3 uppercase tracking-wide text-gray-500">{cat}</h3>
              <ul>
                {SPOF_ITEMS.filter(i => i.category === cat).map(item => (
                  <li key={item.id}
                    onClick={() => toggle(item.id)}
                    className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0 cursor-pointer hover:bg-gray-50 rounded-lg px-2 -mx-2 transition-all">
                    <div className={`w-5 h-5 min-w-[20px] rounded flex items-center justify-center text-xs text-white font-bold transition-all ${checked[item.id] ? 'bg-blue-primary' : 'border-2 border-gray-200'}`}
                      style={checked[item.id] ? { background: '#0D3B6E' } : {}}>
                      {checked[item.id] ? '✓' : ''}
                    </div>
                    <span className={`text-sm transition-all ${checked[item.id] ? 'line-through text-gray-300' : 'text-gray-700'}`}>
                      {item.item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {pct === 100 && (
            <div className="bsg-card border-green-200 bg-green-50 text-center py-8">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-display font-bold text-xl text-green-800 mb-2">SPOF Audit Complete</h3>
              <p className="text-green-600 text-sm">All {SPOF_ITEMS.length} single point of failure checks have been verified for {project}.</p>
            </div>
          )}
        </div>
      </AdminLayout>
    </>
  )
}
