import TodayRoutine from "@/components/sections/TodayRoutine"
import Homework from "@/components/sections/Homework"
import Stories from "@/components/sections/Stories"

export default function HomePage() {
  return (
    <div className="space-y-6">
      <TodayRoutine />
      <Homework />
      <Stories />
    </div>
  )
}


