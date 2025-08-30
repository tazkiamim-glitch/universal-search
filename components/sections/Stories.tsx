import StoryCard from "@/components/cards/StoryCard"
import { stories } from "@/lib/mock/home"

export default function Stories() {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold text-slate-800">স্টোরিজ</h2>
      <div className="flex gap-3 overflow-x-auto pb-1">
        {stories.map((s) => (
          <StoryCard key={s.id} title={s.title} caption={s.caption} image={s.image} />
        ))}
      </div>
    </section>
  )
}


