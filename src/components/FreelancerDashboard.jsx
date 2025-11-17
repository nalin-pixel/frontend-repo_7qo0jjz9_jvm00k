import { Upload, CalendarDays } from "lucide-react"
import { FreelancerStats } from "./StatCards"
import { FreelancerLists } from "./Lists"

export default function FreelancerDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800 transition">
            <Upload className="h-4 w-4" />
            Quick Upload
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <CalendarDays className="h-4 w-4" />
            Calendar
          </button>
        </div>
      </div>

      <AvailabilityToggle />

      <FreelancerStats />

      <FreelancerLists />
    </div>
  )
}

function AvailabilityToggle() {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
      <div>
        <p className="font-medium text-slate-900">Availability</p>
        <p className="text-sm text-slate-600">Let PMs know if you can accept work</p>
      </div>
      <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50">
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
        Available
      </button>
    </div>
  )
}
