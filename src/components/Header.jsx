import { Menu, Bell, User, LogOut, Shield, Briefcase } from "lucide-react"

export default function Header({ role, onSwitchRole, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/60 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="inline-flex lg:hidden items-center justify-center rounded-md p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
            aria-label="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="Ethiostar" className="h-6 w-6" />
            <span className="font-semibold text-slate-900">Ethiostar CMS</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <RolePill role={role} onSwitchRole={onSwitchRole} />

          <button className="relative inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
          </button>

          <div className="hidden sm:flex items-center gap-3 pl-2">
            <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5">
              <User className="h-4 w-4 text-slate-500" />
              <span className="text-sm text-slate-700">alex@ethiostar.com</span>
            </div>
            <button className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-slate-700 hover:bg-slate-50">
              <LogOut className="h-4 w-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

function RolePill({ role, onSwitchRole }) {
  const isPM = role === "pm"
  return (
    <button
      onClick={onSwitchRole}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-700 shadow-sm hover:bg-slate-50 transition"
      title="Switch role"
    >
      {isPM ? (
        <>
          <Shield className="h-4 w-4 text-blue-600" />
          <span>PM view</span>
        </>
      ) : (
        <>
          <Briefcase className="h-4 w-4 text-emerald-600" />
          <span>Freelancer view</span>
        </>
      )}
    </button>
  )
}
