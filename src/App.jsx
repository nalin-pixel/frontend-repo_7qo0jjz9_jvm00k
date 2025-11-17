import { useState } from "react"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import PMDashboard from "./components/PMDashboard"
import FreelancerDashboard from "./components/FreelancerDashboard"
import { Plus, Upload, Search, UserPlus, Filter, CalendarDays, FileUp, CheckCircle2, AlertCircle, DollarSign, Settings as SettingsIcon, Globe2, Languages } from "lucide-react"

export default function App() {
  const [role, setRole] = useState("pm") // "pm" | "freelancer"
  const [section, setSection] = useState("overview")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleSwitchRole = () => {
    const next = role === "pm" ? "freelancer" : "pm"
    setRole(next)
    // reset to overview when switching roles
    setSection("overview")
  }

  const handleNavigate = (key) => {
    setSection(key)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header role={role} onSwitchRole={handleSwitchRole} onToggleSidebar={() => setSidebarOpen(true)} />

      <div className="flex">
        <Sidebar
          role={role}
          section={section}
          onNavigate={handleNavigate}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 lg:pl-72">
          <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
            {role === "pm" ? (
              <PMView section={section} />
            ) : (
              <FreelancerView section={section} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function PMView({ section }) {
  if (section === "overview") return <PMDashboard />
  if (section === "projects") return <ProjectsPage />
  if (section === "freelancers") return <FreelancersPage />
  if (section === "payments") return <PaymentsPage />
  if (section === "settings") return <SettingsPage />
  return null
}

function FreelancerView({ section }) {
  if (section === "overview") return <FreelancerDashboard />
  if (section === "my-projects") return <MyProjectsPage />
  if (section === "deliveries") return <DeliveriesPage />
  if (section === "payments") return <PaymentsPage isFreelancer />
  if (section === "availability") return <AvailabilityPage />
  if (section === "settings") return <SettingsPage isFreelancer />
  return null
}

// ——— Pages ———
function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Projects</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              placeholder="Search by name, ID, language…"
              className="w-64 max-w-[70vw] rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/5"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Filter className="h-4 w-4" />
            Filters
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
            <Plus className="h-4 w-4" />
            New Project
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-600">#ET-10{i}</p>
                <h3 className="mt-1 font-semibold text-slate-900">Marketing Brochure</h3>
                <p className="mt-1 text-sm text-slate-600 flex items-center gap-2"><Languages className="h-4 w-4" /> EN → Amharic</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">In progress</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-600">
              <div>
                <p className="text-slate-500">Delivery</p>
                <p className="font-medium text-slate-800">Fri, 6 PM</p>
              </div>
              <div>
                <p className="text-slate-500">Words</p>
                <p className="font-medium text-slate-800">2,300</p>
              </div>
              <div>
                <p className="text-slate-500">Assigned</p>
                <p className="font-medium text-slate-800">Selam A.</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
                <UserPlus className="h-4 w-4" />
                Assign
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
                <Upload className="h-4 w-4" />
                Upload Files
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FreelancersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Freelancers</h2>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              placeholder="Search by name, language…"
              className="w-64 max-w-[70vw] rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/5"
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
            <UserPlus className="h-4 w-4" />
            Add Freelancer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {["Selam A.", "Kebede T.", "Ruth M.", "Hanna G.", "Dawit K."] .map((name, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-slate-900">{name}</h3>
                <p className="mt-1 text-sm text-slate-600 flex items-center gap-2"><Globe2 className="h-4 w-4" /> EN → Amharic</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700">Available</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-600">
              <div>
                <p className="text-slate-500">Completed</p>
                <p className="font-medium text-slate-800">73</p>
              </div>
              <div>
                <p className="text-slate-500">Rating</p>
                <p className="font-medium text-slate-800">4.8</p>
              </div>
              <div>
                <p className="text-slate-500">Last delivery</p>
                <p className="font-medium text-slate-800">Today</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50">Assign</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PaymentsPage({ isFreelancer }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Payments</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Filter className="h-4 w-4" />
            Filters
          </button>
          {!isFreelancer && (
            <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
              <DollarSign className="h-4 w-4" />
              Mark Paid
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left font-medium">Invoice</th>
              <th className="px-4 py-3 text-left font-medium">Freelancer</th>
              <th className="px-4 py-3 text-left font-medium">Amount</th>
              <th className="px-4 py-3 text-left font-medium">Status</th>
              <th className="px-4 py-3 text-left font-medium">Date</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {[1,2,3,4,5].map((i) => (
              <tr key={i} className="border-t border-slate-100">
                <td className="px-4 py-3">INV-24{i}</td>
                <td className="px-4 py-3">Selam A.</td>
                <td className="px-4 py-3">$240</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700">
                    <AlertCircle className="h-3.5 w-3.5" /> Pending
                  </span>
                </td>
                <td className="px-4 py-3">Mar 21</td>
                <td className="px-4 py-3 text-right">
                  {!isFreelancer && (
                    <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-700 hover:bg-slate-50">
                      <CheckCircle2 className="h-4 w-4" />
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsPage({ isFreelancer }) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-4 lg:col-span-2">
          <h3 className="font-semibold text-slate-900">Profile</h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Full name" placeholder="Your name" />
            <Input label="Email" placeholder="name@ethiostar.com" type="email" />
            <Input label="Language pair" placeholder="EN → Amharic" />
            <Input label="Rate (per word)" placeholder={isFreelancer ? "$0.10" : "$0.12"} />
          </div>
          <div className="mt-4">
            <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
              <SettingsIcon className="h-4 w-4" />
              Save Changes
            </button>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="font-semibold text-slate-900">Notifications</h3>
          <div className="mt-4 space-y-3 text-sm">
            <Toggle label="Project updates" defaultChecked />
            <Toggle label="Payment status" defaultChecked />
            <Toggle label="Weekly summary" />
          </div>
        </div>
      </div>
    </div>
  )
}

function MyProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">My Projects</h2>
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {[1,2,3].map((i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-600">#ET-10{i}</p>
                <h3 className="mt-1 font-semibold text-slate-900">Marketing Brochure</h3>
                <p className="mt-1 text-sm text-slate-600 flex items-center gap-2"><Languages className="h-4 w-4" /> EN → Amharic</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">In progress</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-slate-600">
              <div>
                <p className="text-slate-500">Delivery</p>
                <p className="font-medium text-slate-800">Fri, 6 PM</p>
              </div>
              <div>
                <p className="text-slate-500">Words</p>
                <p className="font-medium text-slate-800">2,300</p>
              </div>
              <div>
                <p className="text-slate-500">PM</p>
                <p className="font-medium text-slate-800">Alex</p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
                <FileUp className="h-4 w-4" />
                Upload
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DeliveriesPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Deliveries</h2>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-700">Upload files</p>
            <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
              <FileUp className="mx-auto h-6 w-6 text-slate-500" />
              <p className="mt-2 text-sm text-slate-600">Drag & drop or click to upload your translated files</p>
              <button className="mt-3 inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
                <Upload className="h-4 w-4" /> Choose files
              </button>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-700">Delivery notes</p>
            <textarea
              className="min-h-[140px] w-full rounded-lg border border-slate-200 bg-white p-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/5"
              placeholder="Add notes for the PM (terminology decisions, questions, blockers)…"
            />
            <div className="flex items-center justify-end">
              <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800">
                <CheckCircle2 className="h-4 w-4" /> Submit delivery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AvailabilityPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-slate-900">Availability</h2>

      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
        <div>
          <p className="font-medium text-slate-900">Current status</p>
          <p className="text-sm text-slate-600">Let PMs know if you can accept work</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Available
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <h3 className="font-semibold text-slate-900">Upcoming deadlines</h3>
        <div className="mt-4 space-y-3">
          {[1,2,3].map((i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <CalendarDays className="h-4 w-4 text-slate-500" />
                ET-10{i} • Fri, 6 PM
              </div>
              <span className="inline-flex items-center rounded-full bg-orange-50 px-2 py-1 text-xs font-medium text-orange-700">Due soon</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ——— UI atoms ———
function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-sm text-slate-700">{label}</span>
      <input
        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/5"
        {...props}
      />
    </label>
  )
}

function Toggle({ label, defaultChecked }) {
  return (
    <label className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
      <span className="text-sm text-slate-700">{label}</span>
      <input type="checkbox" defaultChecked={defaultChecked} className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900" />
    </label>
  )
}
