import { Plus, Upload, UserPlus } from "lucide-react"
import { PMStats } from "./StatCards"
import { PMLists } from "./Lists"

export default function PMDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-3 py-2 text-sm hover:bg-slate-800 transition">
            <Plus className="h-4 w-4" />
            New Project
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Upload className="h-4 w-4" />
            Upload Files
          </button>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <UserPlus className="h-4 w-4" />
            Add Freelancer
          </button>
        </div>
      </div>

      <PMStats />

      <PMLists />
    </div>
  )
}
