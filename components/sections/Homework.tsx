import HomeworkCard from "@/components/cards/HomeworkCard"
import { homework } from "@/lib/mock/home"

export default function Homework() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-800">তোমার হোমওয়ার্ক</h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {homework.map((h) => (
          <div key={h.id} className="min-w-[calc(100%-1rem)]">
            <HomeworkCard title={h.title} countdown={h.countdown} />
          </div>
        ))}
      </div>
    </section>
  )
}


