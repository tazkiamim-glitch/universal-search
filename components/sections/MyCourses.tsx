"use client"
import CourseBannerCard from "@/components/cards/CourseBannerCard"
import { myCourses } from "@/lib/mock/courses"
import { useRouter } from "next/navigation"

export default function MyCourses() {
  const router = useRouter()
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-bold text-slate-800">আমার কোর্স</h2>
      <div className="space-y-4">
        {myCourses.map((c) => (
          <CourseBannerCard
            key={c.id}
            title={c.title}
            badge={c.badge as any}
            cta={{ text: c.cta.text }}
            image={c.banner}
            onCTA={() => {
              if (c.cta.action === "continue" && (c.cta as any).program) {
                router.push(`/program/${(c.cta as any).program}`)
              }
            }}
          />
        ))}
      </div>
    </section>
  )
}


