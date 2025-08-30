import { ChevronRight } from "lucide-react"

export default function RoutineCard({ title, time }: { title: string; time: string }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm ring-1 ring-black/5 p-4 flex items-center gap-3">
      <div className="w-1.5 self-stretch rounded-full bg-gradient-to-b from-teal-400 to-pink-400" />
      <div className="flex-1">
        <div className="font-semibold text-slate-800">{title}</div>
        <div className="text-sm text-slate-500">{time}</div>
      </div>
      <div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#4B6BFF] to-[#7A5CFF] text-white flex items-center justify-center shadow">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}


