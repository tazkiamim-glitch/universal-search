import RoutineCard from "@/components/cards/RoutineCard"
import { todayRoutine } from "@/lib/mock/home"

export default function TodayRoutine() {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">আজকের রুটিন</h2>
        <button className="text-[#6C5CE7] text-sm">রুটিন দেখো →</button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {todayRoutine.map((r) => (
          <div key={r.id} className="min-w-[calc(100%-1rem)]">
            <RoutineCard title={r.title} time={r.time} />
          </div>
        ))}
      </div>
    </section>
  )
}


