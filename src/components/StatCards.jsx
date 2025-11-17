import { GaugeCircle, Clock, CheckCircle2, DollarSign, Activity } from "lucide-react"

export function StatCard({ title, value, icon: Icon, trend, tone = "slate" }) {
  const toneMap = {
    slate: {
      bg: "bg-slate-50",
      text: "text-slate-700",
      icon: "text-slate-600",
    },
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-700",
      icon: "text-blue-600",
    },
    emerald: {
      bg: "bg-emerald-50",
      text: "text-emerald-700",
      icon: "text-emerald-600",
    },
    orange: {
      bg: "bg-orange-50",
      text: "text-orange-700",
      icon: "text-orange-600",
    },
  }
  const t = toneMap[tone] || toneMap.slate

  return (
    <div className={`rounded-xl border border-slate-200 p-4 ${t.bg}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm ${t.text}`}>{title}</p>
          <p className="text-2xl font-semibold text-slate-900">{value}</p>
        </div>
        {Icon && <Icon className={`h-6 w-6 ${t.icon}`} />}
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
          <Activity className="h-4 w-4" />
          <span>{trend}</span>
        </div>
      )}
    </div>
  )
}

export function PMStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Active Projects" value="12" icon={GaugeCircle} tone="blue" trend="+2 this week" />
      <StatCard title="Due This Week" value="5" icon={Clock} tone="orange" trend="2 overdue" />
      <StatCard title="Completed" value="98" icon={CheckCircle2} tone="emerald" trend="+8 this month" />
      <StatCard title="Pending Payments" value="$1,240" icon={DollarSign} trend="3 invoices" />
    </div>
  )
}

export function FreelancerStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Assigned" value="6" icon={GaugeCircle} tone="blue" trend="+1 new" />
      <StatCard title="Due Soon" value="2" icon={Clock} tone="orange" trend="Tomorrow: 1" />
      <StatCard title="Delivered" value="73" icon={CheckCircle2} tone="emerald" trend="+3 this week" />
      <StatCard title="Pending Payout" value="$560" icon={DollarSign} trend="2 invoices" />
    </div>
  )
}
