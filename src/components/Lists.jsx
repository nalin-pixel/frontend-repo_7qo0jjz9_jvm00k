import { ChevronRight, FileText, Languages, User, Calendar, DollarSign } from "lucide-react"

export function ListItem({ title, subtitle, meta, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 hover:bg-slate-50 transition"
    >
      <div>
        <p className="font-medium text-slate-900">{title}</p>
        <p className="text-sm text-slate-600">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {meta && <span className="text-sm text-slate-500">{meta}</span>}
        <ChevronRight className="h-4 w-4 text-slate-400" />
      </div>
    </button>
  )
}

export function PMLists() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Recent Projects</h3>
        <ListItem title="#ET-104 Marketing Brochure" subtitle="EN → Amharic • 2,300 words • Due Fri" meta="In progress" />
        <ListItem title="#ET-103 Website Localization" subtitle="EN → Tigrinya • 8,400 words • Due Thu" meta="Review" />
        <ListItem title="#ET-102 Legal Contract" subtitle="EN → Oromo • 1,200 words • Due Tue" meta="Assigned" />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Freelancer Activity</h3>
        <ListItem title="Selam A." subtitle="Delivered: EN → Amharic • 2,300 words" meta="Under review" />
        <ListItem title="Kebede T." subtitle="Accepted: EN → Oromo • 1,200 words" meta="Due Tue" />
        <ListItem title="Ruth M." subtitle="Requested more context" meta="Reply needed" />
      </div>

      <div className="lg:col-span-2 space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Payments</h3>
        <ListItem title="Invoice #INV-245" subtitle="Selam A. • $240" meta="Pending" />
        <ListItem title="Invoice #INV-244" subtitle="Kebede T. • $180" meta="Paid" />
        <ListItem title="Invoice #INV-243" subtitle="Ruth M. • $320" meta="Under review" />
      </div>
    </div>
  )
}

export function FreelancerLists() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">My Projects</h3>
        <ListItem title="#ET-104 Marketing Brochure" subtitle="EN → Amharic • 2,300 words" meta="Due Fri" />
        <ListItem title="#ET-102 Legal Contract" subtitle="EN → Oromo • 1,200 words" meta="Due Tue" />
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Deliverables</h3>
        <ListItem title="#ET-104 Files" subtitle="Upload translated files" meta="Pending" />
        <ListItem title="#ET-102 Files" subtitle="Upload translated files" meta="In progress" />
      </div>

      <div className="lg:col-span-2 space-y-3">
        <h3 className="text-sm font-semibold text-slate-700">Payments</h3>
        <ListItem title="Invoice #INV-245" subtitle="$240 • EN → Amharic • 2,300 words" meta="Under review" />
        <ListItem title="Invoice #INV-244" subtitle="$180 • EN → Oromo • 1,200 words" meta="Paid" />
      </div>
    </div>
  )
}
