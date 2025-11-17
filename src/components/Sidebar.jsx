import { Home, FolderKanban, Users, DollarSign, Settings, CalendarDays, FileUp, CheckCircle2, ClipboardList } from "lucide-react"

export default function Sidebar({ role = "pm", section, onNavigate, open, onClose }) {
  const pmItems = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "projects", label: "Projects", icon: FolderKanban },
    { key: "freelancers", label: "Freelancers", icon: Users },
    { key: "payments", label: "Payments", icon: DollarSign },
    { key: "settings", label: "Settings", icon: Settings },
  ]

  const freelancerItems = [
    { key: "overview", label: "Overview", icon: Home },
    { key: "my-projects", label: "My Projects", icon: ClipboardList },
    { key: "deliveries", label: "Deliveries", icon: FileUp },
    { key: "payments", label: "Payments", icon: DollarSign },
    { key: "availability", label: "Availability", icon: CalendarDays },
    { key: "settings", label: "Settings", icon: Settings },
  ]

  const items = role === "pm" ? pmItems : freelancerItems

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-sm transition-opacity lg:hidden ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className={`fixed z-50 inset-y-0 left-0 w-72 bg-white border-r border-slate-200/70 transform transition-transform duration-200 ease-out lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="h-14 flex items-center px-4 border-b border-slate-200/60">
          <span className="font-semibold text-slate-900">Navigation</span>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-3.5rem)]">
          {items.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition border border-transparent hover:border-slate-200 ${
                section === key ? "bg-slate-900 text-white hover:border-transparent" : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}
