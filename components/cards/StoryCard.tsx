export default function StoryCard({ title, caption, image }: { title: string; caption: string; image: string }) {
  return (
    <div className="min-w-[180px] rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 bg-white">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-28 object-cover" />
        <div className="absolute inset-0 bg-black/20 grid place-items-center">
          <div className="w-10 h-10 rounded-full bg-white/90 grid place-items-center">▶</div>
        </div>
      </div>
      <div className="p-3">
        <div className="text-sm font-semibold text-slate-800 line-clamp-1">{title}</div>
        <div className="text-xs text-slate-500 line-clamp-1">{caption}</div>
      </div>
    </div>
  )
}


