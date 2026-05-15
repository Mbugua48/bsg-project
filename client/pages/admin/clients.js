import Head from 'next/head'
import { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { clientsAPI } from '../../lib/api'
import toast from 'react-hot-toast'

export default function ClientsPage() {
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ company_name: '', contact_name: '', email: '', phone: '', industry: '' })
  const [saving, setSaving] = useState(false)

  const load = () => clientsAPI.list().then(r => setClients(r.data.results || r.data)).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await clientsAPI.create(form)
      toast.success('Client added!')
      setShowModal(false)
      setForm({ company_name: '', contact_name: '', email: '', phone: '', industry: '' })
      load()
    } catch {
      toast.error('Failed to add client.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Head><title>Clients — BSG Admin</title></Head>
      <AdminLayout title="Clients">
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-400 text-sm">{clients.length} registered clients</p>
          <button onClick={() => setShowModal(true)} className="btn-primary">+ Add Client</button>
        </div>

        <div className="bsg-card">
          {loading ? <p className="text-gray-400 text-sm py-4 text-center">Loading...</p> : (
            <table className="bsg-table">
              <thead>
                <tr>
                  <th>Company</th><th>Contact</th><th>Email</th>
                  <th>Projects</th><th>Industry</th><th>Since</th>
                </tr>
              </thead>
              <tbody>
                {clients.map(c => (
                  <tr key={c.id}>
                    <td><div className="font-semibold text-gray-800 text-sm">{c.company_name}</div></td>
                    <td>{c.contact_name}</td>
                    <td><span className="text-blue-600 text-xs">{c.email}</span></td>
                    <td><span className="badge badge-blue">{c.project_count || 0} project{c.project_count !== 1 ? 's' : ''}</span></td>
                    <td><span className="text-xs text-gray-400">{c.industry || '—'}</span></td>
                    <td className="text-xs text-gray-400">{new Date(c.created_at).getFullYear()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl">
              <h3 className="font-display font-bold text-xl mb-5" style={{ color: '#0D3B6E' }}>Add New Client</h3>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="bsg-label">Company Name</label>
                  <input className="bsg-input" required value={form.company_name}
                    onChange={e => setForm({ ...form, company_name: e.target.value })} />
                </div>
                <div>
                  <label className="bsg-label">Contact Person</label>
                  <input className="bsg-input" required value={form.contact_name}
                    onChange={e => setForm({ ...form, contact_name: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="bsg-label">Email</label>
                    <input className="bsg-input" type="email" required value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="bsg-label">Phone</label>
                    <input className="bsg-input" value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="bsg-label">Industry</label>
                  <input className="bsg-input" placeholder="e.g. Real Estate" value={form.industry}
                    onChange={e => setForm({ ...form, industry: e.target.value })} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
                    {saving ? 'Saving...' : 'Add Client'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </AdminLayout>
    </>
  )
}
