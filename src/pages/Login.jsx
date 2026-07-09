import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight } from 'lucide-react'
import { useAuthStore } from '../store/auth'

function AgrogenIllustration() {
  return (
    <div className="w-full max-w-sm opacity-95" style={{ animation: 'truckBounce 1.6s ease-in-out infinite' }}>
      <style>{`
        @keyframes truckBounce {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-5px); }
        }
        @keyframes wheelSpin {
          to { transform: rotate(-360deg); }
        }
        .agro-w1, .agro-w2, .agro-w3 {
          transform-box: fill-box;
          transform-origin: center;
          animation: wheelSpin 0.9s linear infinite;
        }
      `}</style>
      <svg viewBox="0 0 340 210" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="roadStripes" x="0" y="0" width="90" height="45" patternUnits="userSpaceOnUse">
            <rect x="0" y="5" width="35" height="5" fill="white" opacity="0.13" rx="2"/>
            <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="-90 0" dur="1.4s" repeatCount="indefinite"/>
          </pattern>
        </defs>

        {/* Road */}
        <rect x="0" y="165" width="340" height="45" fill="#071a08" rx="4"/>
        <rect x="0" y="165" width="340" height="45" fill="url(#roadStripes)"/>

        {/* Trailer body */}
        <rect x="8" y="78" width="192" height="90" fill="#1a4d1a" rx="10"/>
        <rect x="8" y="78" width="192" height="12" fill="#1f5c1f" rx="10"/>
        <rect x="20" y="100" width="168" height="2" fill="white" opacity="0.08"/>
        <rect x="20" y="115" width="168" height="2" fill="white" opacity="0.08"/>
        <rect x="20" y="130" width="168" height="2" fill="white" opacity="0.08"/>
        <rect x="40" y="92" width="120" height="42" fill="#0b2d10" rx="6" opacity="0.6"/>
        <text x="100" y="108" fill="white" opacity="0.5" fontSize="9" fontWeight="bold" fontFamily="system-ui" textAnchor="middle" letterSpacing="3">AGROGEN</text>
        <text x="100" y="124" fill="white" opacity="0.3" fontSize="7" fontFamily="system-ui" textAnchor="middle">TRANSPORTE DE CARGA</text>

        {/* Cab */}
        <rect x="200" y="88" width="118" height="80" fill="#3d8b3d" rx="12"/>
        <rect x="208" y="76" width="100" height="30" fill="#4a9e4a" rx="10"/>
        <rect x="218" y="68" width="80" height="22" fill="#5cb85c" rx="8"/>
        <rect x="225" y="92" width="68" height="45" fill="#5cb85c" rx="6"/>
        <rect x="229" y="96" width="18" height="37" fill="white" opacity="0.12" rx="3"/>
        <rect x="200" y="110" width="28" height="55" fill="#2e6b2e" rx="2"/>
        <rect x="203" y="132" width="12" height="4" fill="#7bc87b" rx="2"/>
        <rect x="304" y="115" width="14" height="42" fill="#2e6b2e" rx="4"/>
        <rect x="306" y="120" width="10" height="3" fill="#5cb85c" rx="1" opacity="0.6"/>
        <rect x="306" y="126" width="10" height="3" fill="#5cb85c" rx="1" opacity="0.5"/>
        <rect x="306" y="132" width="10" height="3" fill="#5cb85c" rx="1" opacity="0.4"/>
        <rect x="303" y="93"  width="14" height="18" fill="#f07521" rx="3"/>
        <rect x="303" y="150" width="14" height="12" fill="#c0392b" rx="3"/>

        {/* Exhaust pipe */}
        <rect x="196" y="55" width="8" height="28" fill="#374151" rx="4"/>

        {/* Smoke */}
        <circle cx="200" cy="52" r="2" fill="#9ca3af">
          <animate attributeName="r"       values="1;5;7"     dur="1.8s" begin="0s"   repeatCount="indefinite"/>
          <animate attributeName="cy"      values="52;38;28"  dur="1.8s" begin="0s"   repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.7;0.3;0" dur="1.8s" begin="0s"   repeatCount="indefinite"/>
        </circle>
        <circle cx="200" cy="52" r="2" fill="#9ca3af">
          <animate attributeName="r"       values="1;5;7"     dur="1.8s" begin="0.6s" repeatCount="indefinite"/>
          <animate attributeName="cy"      values="52;38;28"  dur="1.8s" begin="0.6s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.7;0.3;0" dur="1.8s" begin="0.6s" repeatCount="indefinite"/>
        </circle>
        <circle cx="200" cy="52" r="2" fill="#9ca3af">
          <animate attributeName="r"       values="1;5;7"     dur="1.8s" begin="1.2s" repeatCount="indefinite"/>
          <animate attributeName="cy"      values="52;38;28"  dur="1.8s" begin="1.2s" repeatCount="indefinite"/>
          <animate attributeName="opacity" values="0.7;0.3;0" dur="1.8s" begin="1.2s" repeatCount="indefinite"/>
        </circle>

        {/* Undercarriage */}
        <rect x="8" y="158" width="310" height="10" fill="#071a08"/>

        {/* Wheel 1 — with spokes */}
        <g className="agro-w1">
          <circle cx="65" cy="167" r="24" fill="#111827"/>
          <circle cx="65" cy="167" r="15" fill="#1f2937"/>
          <line x1="65" y1="152" x2="65" y2="182" stroke="#374151" strokeWidth="2.5"/>
          <line x1="50" y1="167" x2="80" y2="167" stroke="#374151" strokeWidth="2.5"/>
          <line x1="54.9" y1="156.9" x2="75.1" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <line x1="75.1" y1="156.9" x2="54.9" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <circle cx="65" cy="167" r="5" fill="#4b5563"/>
        </g>

        {/* Wheel 2 */}
        <g className="agro-w2">
          <circle cx="155" cy="167" r="24" fill="#111827"/>
          <circle cx="155" cy="167" r="15" fill="#1f2937"/>
          <line x1="155" y1="152" x2="155" y2="182" stroke="#374151" strokeWidth="2.5"/>
          <line x1="140" y1="167" x2="170" y2="167" stroke="#374151" strokeWidth="2.5"/>
          <line x1="144.9" y1="156.9" x2="165.1" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <line x1="165.1" y1="156.9" x2="144.9" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <circle cx="155" cy="167" r="5" fill="#4b5563"/>
        </g>

        {/* Wheel 3 */}
        <g className="agro-w3">
          <circle cx="265" cy="167" r="24" fill="#111827"/>
          <circle cx="265" cy="167" r="15" fill="#1f2937"/>
          <line x1="265" y1="152" x2="265" y2="182" stroke="#374151" strokeWidth="2.5"/>
          <line x1="250" y1="167" x2="280" y2="167" stroke="#374151" strokeWidth="2.5"/>
          <line x1="254.9" y1="156.9" x2="275.1" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <line x1="275.1" y1="156.9" x2="254.9" y2="177.1" stroke="#374151" strokeWidth="2"/>
          <circle cx="265" cy="167" r="5" fill="#4b5563"/>
        </g>
      </svg>
    </div>
  )
}

export default function Login() {
  const navigate   = useNavigate()
  const loginStore = useAuthStore((s) => s.login)
  const [form, setForm] = useState({ email: 'admin@agrogen.mx', password: '123456' })

  function handleSubmit(e) {
    e.preventDefault()
    const nombre = form.email.split('@')[0]
    loginStore('mock-token', { nombre, email: form.email }, ['*'])
    navigate('/')
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[52%] flex-col p-10 relative overflow-hidden" style={{ backgroundColor: '#0b2d10' }}>
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(61,139,61,0.12)' }} />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(240,117,33,0.08)' }} />
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3 relative z-10">
          <img src="/LogoAgrogen2.png" alt="Agrogen" className="h-12 object-contain" />
          <p className="text-white/40 text-[10px] uppercase tracking-widest">Transport Management</p>
        </div>

        {/* Illustration */}
        <div className="flex-1 flex items-center justify-center py-8 relative z-10">
          <AgrogenIllustration />
        </div>

        {/* Text */}
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-white leading-snug mb-3">
            Gestión integral de<br/>
            <span style={{ color: '#f07521' }}>transporte de carga</span>
          </h2>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            Coordina viajes, operadores, flota y finanzas desde un entorno centralizado y de alto rendimiento.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-[360px]">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <img src="/LogoAgrogen2.png" alt="Agrogen" className="h-10 object-contain" />
          </div>

          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#f07521' }}>Bienvenido</p>
            <h1 className="text-2xl font-bold text-slate-900 mb-1">Iniciar sesión</h1>
            <p className="text-sm text-slate-500">Ingresa tus credenciales para acceder a la plataforma.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Correo electrónico</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  placeholder="correo@agrogen.mx"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:border-transparent transition-colors"
                  style={{ '--tw-ring-color': '#3d8b3d' }}
                  onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.2)'}
                  onBlur={(e) => e.target.style.boxShadow = 'none'}
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Contraseña</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-300 focus:outline-none transition-colors"
                  onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(61,139,61,0.2)'}
                  onBlur={(e) => e.target.style.boxShadow = 'none'}
                  value={form.password}
                  onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-white py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#3d8b3d' }}
            >
              Ingresar a la plataforma <ArrowRight size={15} />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Agrogen · Sistema de Gestión de Transporte
          </p>
        </div>
      </div>
    </div>
  )
}
