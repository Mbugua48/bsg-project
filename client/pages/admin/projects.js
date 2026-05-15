import AdminLayout from '../../components/layout/AdminLayout'
import { useState, useEffect } from 'react'
import { projectsAPI, clientsAPI } from '../../lib/api'
import toast from 'react-hot-toast'

const SERVICE_TYPES = [
  { value: 'me_design', label: 'M&E Engineering Design' },
  { value: 'commissioning', label: 'Commissioning & Validation' },
  { value: 'feasibility', label: 'Feasibility Study' },
  { value: 'asset_mgmt', label: 'Asset Lifecycle Management' },
  { value: 'residential', label: 'Residential Engineering' },
  { value: 'project_mgmt', label: 'Project Management' },
]

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [totalCount, setTotalCount] = useState(0)
  const [hasNext, setHasNext] = useState(false)
  const [hasPrev, setHasPrev] = useState(false)
  const [form, setForm] = useState({ title: '', client: '', service_type: 'me_design', status: 'planning' })

  useEffect(() => {
    fetchClients()
  }, [])

  // Fetch projects when page or search term changes (with 300ms debounce)
  useEffect(() => {
    const timer = setTimeout(() => fetchProjects(), 300)
    return () => clearTimeout(timer)
  }, [page, searchTerm])

  // Reset to first page when a new search is performed
  useEffect(() => { setPage(1) }, [searchTerm])

  const fetchProjects = async () => {
    try {
      const res = await projectsAPI.list({ page, search: searchTerm })
      if (res.data.results) {
        setProjects(res.data.results)
        setTotalCount(res.data.count)
        setHasNext(!!res.data.next)
        setHasPrev(!!res.data.previous)
      } else {
        // Fallback for non-paginated API
        setProjects(res.data)
        setTotalCount(res.data.length)
        setHasNext(false)
        setHasPrev(false)
      }
    } catch {
      if (localStorage.getItem('bsg_access_token') === 'demo-token-bypass') {
        setProjects([
          { id: 1, title: 'Riverside Luxury Villas', client_name: 'Fairview Estate', service_type: 'residential', status: 'design' },
          { id: 2, title: 'Nairobi Heights Tower', client_name: 'Westlands LLC', service_type: 'me_design', status: 'planning' },
          { id: 3, title: 'Westgate HVAC Overhaul', client_name: 'Westgate Ltd', service_type: 'me_design', status: 'completed' }
        ])
        setTotalCount(3)
      }
    } finally {
      setLoading(false)
    }
  }

  const fetchClients = async () => {
    try {
      const res = await clientsAPI.list()
      setClients(res.data.results || res.data)
    } catch (err) {
      console.error('Failed to load clients')
    }
  }

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await projectsAPI.update(id, { status: newStatus })
      toast.success('Status updated!')
      fetchProjects()
    } catch (err) {
      toast.error('Failed to update status')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    try {
      await projectsAPI.delete(id)
      toast.success('Project deleted')
      fetchProjects()
    } catch (err) {
      toast.error('Failed to delete project')
    }
  }

  const handleExport = async () => {
    const toastId = toast.loading('Generating Excel file...')
    try {
      // Request the filtered list from the server
      const res = await projectsAPI.exportList({ search: searchTerm })
      
      // Create a download link for the blob data
      const blob = new Blob([res.data], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `BSG_Projects_Export_${new Date().toISOString().split('T')[0]}.xlsx`)
      document.body.appendChild(link)
      link.click()
      
      link.remove()
      window.URL.revokeObjectURL(url)
      toast.success('Download started', { id: toastId })
    } catch (err) {
      toast.error('Export failed. Please try again.', { id: toastId })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.client) return toast.error('Please select a client')

    setSubmitting(true)
    try {
      await projectsAPI.create(form)
      toast.success('New project added!')
      setForm({ title: '', client: '', service_type: 'me_design', status: 'planning' })
      setShowModal(false)
      fetchProjects()
    } catch (err) {
      toast.error(err.response?.data?.detail || 'Failed to create project')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AdminLayout title="Projects">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <p className="text-gray-500 text-sm">Track and manage all active engineering projects.</p>
        <div className="flex gap-3 w-full md:w-auto">
          <button 
            onClick={handleExport}
            disabled={projects.length === 0}
            className="flex-1 md:flex-none bg-white text-gray-600 border border-gray-200 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-50 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <span>📊</span> Export to Excel
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="flex-1 md:flex-none bg-[#FF8C00] text-white px-5 py-2.5 rounded-xl font-bold hover:shadow-lg transition-all"
          >
            + Add Project
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading projects...</div> 
      ) : (
        <>
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-gray-500 text-sm">{totalCount} projects found</p>
          <input
            type="text"
            placeholder="Search projects by name or client..."
            className="w-full sm:w-64 p-2 bg-gray-50 rounded-xl border border-gray-100 focus:bg-white focus:border-[#FF8C00] outline-none transition-all text-sm"
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {projects.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 font-bold text-gray-800">{p.title}</td>
                  <td className="px-6 py-4 text-gray-600">{p.client_name}</td>
                  <td className="px-6 py-4 text-[10px] uppercase font-bold text-gray-400">{p.service_type?.replace('_', ' ')}</td>
                  <td className="px-6 py-4">
                    <select 
                      value={p.status} 
                      onChange={(e) => handleStatusUpdate(p.id, e.target.value)}
                      className="px-2 py-1 rounded-lg text-[10px] font-black uppercase bg-orange-50 text-[#FF8C00] border-none outline-none cursor-pointer hover:bg-orange-100 transition-colors"
                    >
                      <option value="planning">Planning</option>
                      <option value="design">Design</option>
                      <option value="commissioning">Commissioning</option>
                      <option value="completed">Completed</option>
                      <option value="on_hold">On Hold</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => handleDelete(p.id)} className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity">🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>

          {/* Pagination Controls */}
          <div className="bg-gray-50/50 px-6 py-4 flex items-center justify-between border-t border-gray-50">
            <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">
              Page {page}
            </div>
            <div className="flex gap-2">
              <button 
                disabled={!hasPrev || loading}
                onClick={() => setPage(p => p - 1)}
                className="px-4 py-2 rounded-lg text-[10px] font-black uppercase bg-white border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button 
                disabled={!hasNext || loading}
                onClick={() => setPage(p => p + 1)}
                className="px-4 py-2 rounded-lg text-[10px] font-black uppercase bg-white border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </>
    )}

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="font-display font-bold text-2xl mb-1">Add Project</h2>
            <p className="text-gray-500 text-sm mb-6">Enter the project details below.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 block mb-1">Project Name</label>
                <input className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:bg-white focus:border-[#FF8C00] outline-none transition-all" 
                  required value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 block mb-1">Client</label>
                <select className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:bg-white focus:border-[#FF8C00] outline-none transition-all"
                  required value={form.client} onChange={e => setForm({...form, client: e.target.value})}>
                  <option value="">Select a client...</option>
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.company_name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 block mb-1">Service Type</label>
                <select className="w-full p-3 bg-gray-50 rounded-xl border border-gray-100 focus:bg-white focus:border-[#FF8C00] outline-none transition-all"
                  required value={form.service_type} onChange={e => setForm({...form, service_type: e.target.value})}>
                  {SERVICE_TYPES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 py-3 text-sm font-bold text-gray-400 transition-colors hover:text-gray-600">Cancel</button>
                <button type="submit" disabled={submitting} className="flex-1 py-3 bg-[#FF8C00] text-white rounded-xl font-bold shadow-lg shadow-orange-100 disabled:opacity-50 transition-all active:scale-95">
                  {submitting ? 'Adding...' : 'Add Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}