import Head from 'next/head'
import { useEffect, useState } from 'react'
import AdminLayout from '../../components/layout/AdminLayout'
import { staffAPI } from '../../lib/api'
import toast from 'react-hot-toast'

const ROLE_BADGE = { 
  admin: 'badge badge-red', 
  project_manager: 'badge badge-blue', 
  senior_engineer: 'badge badge-indigo',
  engineer: 'badge badge-green' 
}

export default function StaffPage() {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', username: '',
    password: '', role: 'engineer', specialization: 'mechanical', phone: '',
  })

  const load = () => staffAPI.list()
    .then(r => setStaff(r.data.results || r.data))
    .catch(() => {
      if (localStorage.getItem('bsg_access_token') === 'demo-token-bypass') {
        setStaff([
          { id: 1, full_name: 'Eng. Andrew Wahome', role: 'senior_engineer', specialization: 'project_management', workload: 3 },
          { id: 2, full_name: 'Edward Clyne', role: 'engineer', specialization: 'electrical', workload: 2 },
          { id: 3, full_name: 'Emmanuel Anyumba', role: 'engineer', specialization: 'mechanical', workload: 1 },
          { id: 4, full_name: 'Sharon Jebet', role: 'engineer', specialization: 'general', workload: 1 },
          { id: 5, full_name: 'Julieta Gichoro', role: 'admin', specialization: 'general', workload: 0 }
        ])
      }
    })
    .finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await staffAPI.create(form)
      toast.success('Staff member added!')
      setShowModal(false)
      setForm({ first_name: '', last_name: '', email: '', username: '', password: '', role: 'engineer', specialization: 'mechanical', phone: '' })
      load()
    } catch (err) {
      toast.error(err.response?.data?.username?.[0] || 'Failed to add staff.')
    } finally {
      setSaving(false)
    }
  }

  const initials = (s) => {
    const name = s.user?.first_name || s.full_name || ''
    return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase()
  }

  return (
    <>
      <Head><title>Staff — BSG Admin</title></Head>
      <AdminLayout title="Staff">
        <div className="flex items-center justify-between mb-5">
          <p className="text-gray-400 text-sm">{staff.length} team members</p>
          <button onClick={() => setShowModal(true)} className="btn-primary">+ Add Staff</button>
        </div>

        {loading ? <p className="text-gray-400 text-sm py-4">Loading...</p> : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
            {staff.map(s => (
              <div key={s.id} className="bsg-card flex flex-col items-center text-center gap-2">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-display font-bold text-base"
                  style={{ background: '#E8F1FB', color: '#0D3B6E' }}>
                  {initials(s)}
                </div>
                <div>
                  <div className="font-semibold text-sm text-gray-800">{s.full_name}</div>
                  <div className="text-xs text-gray-400 mt-0.5 capitalize">{s.specialization?.replace('_', ' ')}</div>
                </div>
                <span className={ROLE_BADGE[s.role] || 'badge badge-gray'}>{s.role?.replace('_', ' ')}</span>
                <div className="w-full mt-2">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Workload</span>
                    <span>{s.workload} project{s.workload !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill"
                      style={{
                        width: `${Math.min((s.workload / 5) * 100, 100)}%`,
                        background: s.workload >= 4 ? '#E8630A' : '#1A5FA8',
                      }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Staff Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-7 w-full max-w-md shadow-2xl">
              <h3 className="font-display font-bold text-xl mb-5" style={{ color: '#0D3B6E' }}>Add Staff Member</h3>
              <form onSubmit={handleCreate} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="bsg-label">First Name</label>
                    <input className="bsg-input" required value={form.first_name}
                      onChange={e => setForm({ ...form, first_name: e.target.value })} />
                  </div>
                  <div>
                    <label className="bsg-label">Last Name</label>
                    <input className="bsg-input" required value={form.last_name}
                      onChange={e => setForm({ ...form, last_name: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="bsg-label">Email</label>
                  <input className="bsg-input" type="email" required value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="bsg-label">Username</label>
                    <input className="bsg-input" required value={form.username}
                      onChange={e => setForm({ ...form, username: e.target.value })} />
                  </div>
                  <div>
                    <label className="bsg-label">Password</label>
                    <input className="bsg-input" type="password" required value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="bsg-label">Role</label>
                    <select className="bsg-input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                      <option value="senior_engineer">Senior Engineer</option>
                      <option value="project_manager">Project Manager</option>
                      <option value="engineer">Engineer</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                  <div>
                    <label className="bsg-label">Specialization</label>
                    <select className="bsg-input" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })}>
                      <option value="mechanical">Mechanical</option>
                      <option value="electrical">Electrical</option>
                      <option value="hydraulic">Hydraulic</option>
                      <option value="residential">Residential</option>
                      <option value="project_management">Project Mgmt</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="bsg-label">Phone (optional)</label>
                  <input className="bsg-input" value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1">Cancel</button>
                  <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
                    {saving ? 'Adding...' : 'Add Member'}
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
