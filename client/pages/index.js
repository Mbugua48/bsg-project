import Head from 'next/head'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { leadsAPI } from '../lib/api'
import toast from 'react-hot-toast'
import LogoMark from '../components/LogoMark'

const SERVICES = [
  { icon: '⚙️', title: 'M&E Engineering Design', desc: 'Complete mechanical, electrical, and hydraulic system design to international standards.', tag: 'Design' },
  { icon: '✅', title: 'Commissioning & Validation', desc: 'Systematic testing and validation ensuring performance compliance before handover.', tag: 'Commissioning' },
  { icon: '📊', title: 'Feasibility Studies', desc: 'Technical and economic analysis evaluating project viability and optimal approaches.', tag: 'Consulting' },
  { icon: '🔄', title: 'Asset Lifecycle Management', desc: 'Proactive strategies extending operational life of critical building systems.', tag: 'Operations' },
  { icon: '🏠', title: 'Residential Engineering', desc: 'High-end mechanical, electrical, and plumbing systems for luxury residences and multi-unit developments.', tag: 'Residential' },
  { icon: '📋', title: 'Project Management', desc: 'Full project oversight from scope definition through delivery — on time, within budget.', tag: 'Management' },
]

const STATS = [
  { num: '120+', label: 'Projects Delivered' },
  { num: '15+', label: 'Years Experience' },
  { num: '98%', label: 'Client Satisfaction' },
  { num: '40+', label: 'Expert Engineers' },
]

export default function Home() {
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '', company: '',
    service_interest: 'me_design', project_brief: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isTooltipDismissed, setIsTooltipDismissed] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const WHATSAPP_URL = "https://wa.me/254722297830?text=Hello%20BSG,%20I%20would%20like%20to%20enquire%20about%20your%20engineering%20services."
  const TEL_URL = "tel:+254722297830"

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % 2)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const images = [
    '/images/mep-installation.jpg',
    '/images/engineering-wordcloud.jpg',
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await leadsAPI.create(form)
      setSubmitted(true)
      toast.success('Enquiry submitted! We\'ll be in touch within 24 hours.')
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Head>
        <title>BSG — Building Services Group Kenya</title>
      </Head>

      {/* NAV */}
      <nav style={{ background: '#FF8C00' }} className="sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <LogoMark color="#fff" dotColor="#FFF3E0" width={104} height={38} />
          <div className="hidden md:flex items-center gap-1">
            {['Services', 'About', 'Projects'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="text-white hover:text-white/80 text-sm font-bold px-3 py-2 rounded-lg hover:bg-white/10 transition-all">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <Link href="/auth/login" className="text-white hover:text-white/80 text-sm font-bold px-3 py-2 transition-all">
              Staff Login
            </Link>
            <a href="#contact"
              style={{ background: '#FF8C00' }}
              className="hidden sm:block text-white text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
              Get a Quote
            </a>
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FF8C00] border-t border-white/10 px-6 py-4 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
            {['Services', 'About', 'Projects'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}
                className="text-white font-bold text-lg">
                {l}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMenuOpen(false)}
              className="bg-white text-[#FF8C00] text-center font-bold py-3 rounded-xl">
              Get a Quote
            </a>
          </div>
        )}
      </nav>

      {/* HERO WITH IMAGE BLEND */}
      <section
        className="py-24 px-6 text-center relative overflow-hidden transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(255, 140, 0, 0.75) 0%, rgba(255, 165, 0, 0.72) 60%, rgba(255, 140, 0, 0.75) 100%), url('${images[currentImageIndex]}')`
        }}
        key={currentImageIndex}
      >
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative max-w-4xl mx-auto">
          <span style={{ background: 'rgba(232,99,10,0.2)', border: '1px solid rgba(232,99,10,0.4)', color: '#FFA05C' }}
            className="inline-block text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest mb-6">
            Kenya's Premier Engineering Consultancy
          </span>
          <h1 className="font-display font-black text-white mb-5 leading-tight"
            style={{ fontSize: 'clamp(32px,5vw,56px)', textShadow: '0 2px 10px rgba(0,0,0,0.15)' }}>
            Engineering Excellence<br />for <span style={{ color: '#FFF3E0' }}>Modern Infrastructure</span>
          </h1>
          <p className="text-white text-lg max-w-xl mx-auto mb-10 leading-relaxed font-medium">
            BSG delivers precision MEP engineering design, commissioning, and lifecycle management
            for commercial, industrial, and residential projects across East Africa.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" style={{ background: '#FF8C00' }}
              className="text-white font-semibold px-7 py-3.5 rounded-lg hover:opacity-90 transition-opacity">
              Get a Consultation
            </a>
            <a href="#services"
              className="text-white font-medium px-7 py-3.5 rounded-lg border border-white/30 hover:bg-white/10 transition-all">
              Our Services
            </a>
          </div>
          <div className="grid grid-cols-2 md:flex md:gap-12 justify-center mt-12 md:mt-16 gap-8">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-display font-black text-4xl text-white">{s.num}</div>
                <div className="text-white/60 text-sm mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHOTO SHOWCASE SECTION */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="font-display font-bold text-2xl text-center mb-12" style={{ color: '#1A1D23' }}>Featured Engineering Work</h2>
        <div className="grid gap-8 lg:grid-cols-2">
          {images.map((img, idx) => (
            <div key={idx} className="relative overflow-hidden rounded-2xl h-96 shadow-xl transition-all duration-500" style={{ opacity: currentImageIndex === idx ? 1 : 0.4 }}>
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${img}')` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-orange-600/40 to-transparent" />
              <div className="relative z-10 h-full p-8 flex flex-col justify-end text-white">
                <span className="text-xs uppercase tracking-widest text-white/80 mb-2" style={{ color: '#FFF3E0' }}>Engineering Excellence</span>
                <h3 className="font-display font-bold text-2xl">Precision MEP Solutions</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 px-6 max-w-6xl mx-auto">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#FF8C00' }}>Our Services</p>
        <h2 className="font-display font-bold text-3xl mb-3" style={{ color: '#1A1D23' }}>End-to-End Engineering Solutions</h2>
        <p className="text-gray-600 mb-12 max-w-xl">From feasibility through commissioning — integrated mechanical, electrical, and hydraulic engineering across every project phase.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map(s => (
            <div key={s.title} className="bg-white border border-gray-100 rounded-xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all">
              <div className="text-2xl mb-4 w-11 h-11 flex items-center justify-center rounded-xl"
                style={{ background: '#FFF3E0' }}>{s.icon}</div>
              <h3 className="font-display font-bold text-base mb-2" style={{ color: '#1A1D23' }}>{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">{s.desc}</p>
              <span className="text-xs font-semibold px-2 py-1 rounded"
                style={{ background: '#FFF3E0', color: '#D97706' }}>{s.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHY BSG */}
      <section id="about" style={{ background: '#fff' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" style={{
          backgroundImage: `linear-gradient(to right, rgba(255, 140, 0, 0.08), rgba(255, 140, 0, 0.12)), url('${images[(currentImageIndex + 1) % 2]}')`
        }}>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#FF8C00' }}>Why BSG</p>
            <h2 className="font-display font-bold text-3xl mb-4" style={{ color: '#1A1D23' }}>Built on Precision.<br/>Trusted by Leaders.</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">
              We combine deep engineering expertise with practical project delivery — bridging the gap between design intent and operational reality.
            </p>
            {[
              ['ISO-aligned Delivery', 'Processes that meet international engineering standards'],
              ['Multidisciplinary Teams', 'MEP, residential, and project management under one roof'],
              ['Data-Driven Analysis', 'SPOF analysis, load modeling, and lifecycle costing'],
              ['East Africa Expertise', 'Deep knowledge of local regulations and supply chains'],
            ].map(([title, desc]) => (
              <div key={title} className="flex gap-3 mb-4">
                <div className="w-6 h-6 min-w-[24px] rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5"
                  style={{ background: '#FF8C00' }}>✓</div>
                <div>
                  <div className="font-semibold text-sm text-gray-800">{title}</div>
                  <div className="text-gray-600 text-sm">{desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-2xl p-7 text-white" style={{ background: '#FF8C00' }}>
            <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-5">Live Performance Metrics</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['94%', 'On-time delivery rate', '↑ 3% YoY'],
                ['12', 'Active projects', 'Q1 2025'],
                ['KES 2.4B', 'Project value managed', 'Cumulative'],
                ['0', 'Reported SPOF failures', '36-month record'],
              ].map(([val, lbl, badge]) => (
                <div key={lbl} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
                  <div className="font-display font-black text-3xl text-white">{val}</div>
                  <div className="text-white text-xs font-bold mt-1">{lbl}</div>
                  <span className="text-xs font-semibold mt-2 inline-block px-2 py-0.5 rounded"
                    style={{ background: 'rgba(232,99,10,0.25)', color: '#FFA05C' }}>{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact" style={{ background: '#F8F9FB' }} className="py-20 px-6">
        <div className="max-w-xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#FF8C00' }}>Contact Us</p>
          <h2 className="font-display font-bold text-3xl mb-3" style={{ color: '#1A1D23' }}>Start Your Project</h2>
          <p className="text-gray-600 mb-10">Share your requirements and our team will respond within 24 hours.</p>
          {submitted ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-green-700 font-medium">
              ✓ Thank you! Your enquiry has been received. Our team will contact you shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="text-left bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="bsg-label">First Name</label>
                  <input className="bsg-input" required placeholder="James"
                    value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} />
                </div>
                <div>
                  <label className="bsg-label">Last Name</label>
                  <input className="bsg-input" required placeholder="Kariuki"
                    value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} />
                </div>
              </div>
              <div className="mb-4">
                <label className="bsg-label">Email Address</label>
                <input className="bsg-input" type="email" required placeholder="yourname@company.co.ke"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="mb-4">
                <label className="bsg-label">Company</label>
                <input className="bsg-input" required placeholder="Acme Developers Ltd"
                  value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
              </div>
              <div className="mb-4">
                <label className="bsg-label">Service Required</label>
                <select className="bsg-input" value={form.service_interest}
                  onChange={e => setForm({ ...form, service_interest: e.target.value })}>
                  <option value="me_design">MEP Engineering Design</option>
                  <option value="commissioning">Commissioning & Validation</option>
                  <option value="feasibility">Feasibility Study</option>
                  <option value="residential">Residential Engineering</option>
                  <option value="asset_mgmt">Asset Lifecycle Management</option>
                  <option value="project_mgmt">Project Management</option>
                </select>
              </div>
              <div className="mb-6">
                <label className="bsg-label">Project Brief</label>
                <textarea className="bsg-input min-h-[100px] resize-y" placeholder="Describe your project requirements, timeline, and scope..."
                  value={form.project_brief} onChange={e => setForm({ ...form, project_brief: e.target.value })} />
              </div>
              <button type="submit" disabled={submitting}
                className="w-full btn-primary py-3.5 text-base disabled:opacity-60">
                {submitting ? 'Submitting...' : 'Submit Enquiry →'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#0D3B6E' }} className="py-10 px-6 text-center text-white/50 text-sm">
        <div className="font-display font-black text-xl text-white mb-2"><LogoMark color="#fff" dotColor="#FF8C00" width={120} height={42} /></div>
        <p>Tetu Apartments, State House Avenue · P.O. Box 54529-00200 Nairobi</p>
        <p className="mt-1">
          Tel: <a href={TEL_URL} className="hover:text-white transition-colors">+254 722 297 830</a> · Email: info@buildingservices-group.com
        </p>
        <p className="mt-2">© {new Date().getFullYear()} BSG. All rights reserved.</p>
      </footer>

      {/* FLOATING CALL BUTTON */}
      <a 
        href={TEL_URL}
        className="fixed bottom-24 right-6 z-50 bg-blue-primary text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all active:scale-95"
        aria-label="Call Us"
      >
        <span className="text-2xl">📞</span>
      </a>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-all active:scale-95"
        aria-label="Chat on WhatsApp"
      >
        {/* Brand Styled Tooltip */}
        <span className={`absolute right-16 bg-white text-gray-800 text-[13px] font-bold px-4 py-2 rounded-xl shadow-lg opacity-0 transition-all transform translate-x-4 whitespace-nowrap border border-gray-100 flex items-center gap-2 ${!isTooltipDismissed ? 'group-hover:opacity-100 group-hover:translate-x-0' : 'pointer-events-none'}`}>
          <span className="text-[#25D366] text-lg">●</span>
          Chat with an Engineer
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsTooltipDismissed(true);
            }}
            className="ml-1 p-1 hover:bg-gray-100 rounded-full transition-colors leading-none text-gray-400 hover:text-gray-600"
            title="Hide"
          >
            ✕
          </button>
          <div className="absolute right-[-5px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45 border-r border-t border-gray-100" />
        </span>
        
        {/* Official WhatsApp SVG Icon */}
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .01 5.437 0 12.045c0 2.112.552 4.171 1.597 5.991L0 24l6.135-1.61a11.793 11.793 0 005.915 1.594h.005c6.604 0 12.039-5.437 12.042-12.045.002-3.207-1.248-6.22-3.51-8.482z"/>
        </svg>
      </a>
    </>
  )
}
