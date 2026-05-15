import Head from 'next/head'
import { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { leadsAPI } from '../../lib/api'
import toast from 'react-hot-toast'

const SCORE_LABEL = (s) => s >= 80 ? 'Hot' : s >= 60 ? 'Warm' : 'Cold'
const SCORE_CLASS = (s) => s >= 80 ? 'badge badge-red' : s >= 60 ? 'badge badge-orange' : 'badge badge-gray'

export default function LeadsPage() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [converting, setConverting] = useState(null)

  const load = () => leadsAPI.list().then(r => setLeads(r.data.results || r.data)).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const handleConvert = async (lead) => {
    if (!confirm(`Convert "${lead.first_name} ${lead.last_name}" to a client?`)) return
    setConverting(lead.id)
    try {
      await leadsAPI.convert(lead.id)
      toast.success('Lead converted to client!')
      load()
    } catch (err) {
      toast.error(err.response?.data?.error || 'Conversion failed.')
    } finally {
      setConverting(null)
    }
  }

  return (
    <>
      <Head><title>Leads — BSG Admin</title></Head>
      <AdminLayout title="Leads">
        <p className="text-gray-400 text-sm mb-5">{leads.length} leads captured · Scored automatically by service type, brief detail, and status</p>

        <div className="bsg-card">
          {loading ? <p className="text-gray-400 text-sm py-4 text-center">Loading...</p> : (
            <table className="bsg-table">
              <thead>
                <tr>
                  <th>Contact</th><th>Company</th><th>Service</th>
                  <th>Score</th><th>Status</th><th>Date</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map(l => (
                  <tr key={l.id}>
                    <td>
                      <div className="font-semibold text-sm text-gray-800">{l.first_name} {l.last_name}</div>
                      <div className="text-xs text-gray-400">{l.email}</div>
                    </td>
                    <td className="text-sm">{l.company}</td>
                    <td className="text-xs text-gray-500">{l.service_interest?.replace('_', ' ')}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all"
                            style={{
                              width: `${l.score}%`,
                              background: l.score >= 80 ? '#C62828' : l.score >= 60 ? '#E8630A' : '#8A92A0'
                            }} />
                        </div>
                        <span className="text-xs font-bold text-gray-600">{l.score}</span>
                      </div>
                      <span className={SCORE_CLASS(l.score)}>{SCORE_LABEL(l.score)}</span>
                    </td>
                    <td><span className="badge badge-gray capitalize">{l.status}</span></td>
                    <td className="text-xs text-gray-400">{new Date(l.created_at).toLocaleDateString()}</td>
                    <td>
                      {l.status !== 'converted' ? (
                        <button
                          onClick={() => handleConvert(l)}
                          disabled={converting === l.id}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all hover:bg-blue-50 disabled:opacity-50"
                          style={{ color: '#0D3B6E', borderColor: '#0D3B6E' }}>
                          {converting === l.id ? '...' : 'Convert →'}
                        </button>
                      ) : (
                        <span className="badge badge-green">Converted</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </AdminLayout>
    </>
  )
}
