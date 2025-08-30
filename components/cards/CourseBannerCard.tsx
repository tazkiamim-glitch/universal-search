import PillBadge from "@/components/ui/pill-badge"
import CTAButton from "@/components/ui/CTAButton"

type Props = {
  title: string
  badge?: { type: "green" | "orange"; text: string }
  cta: { text: string }
  onCTA?: () => void
  image?: string
}

export default function CourseBannerCard({ title, badge, cta, onCTA, image }: Props) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-sm ring-1 ring-black/5 bg-gradient-to-br from-slate-800 to-slate-700 text-white">
      <div className="p-4 min-h-[120px] flex flex-col justify-between" style={{backgroundImage: image ? `url(${image})` : undefined, backgroundSize: "cover", backgroundPosition: "center"}}>
        {badge && <PillBadge variant={badge.type as any}>{badge.text}</PillBadge>}
        <div className="flex items-end justify-between">
          <div className="text-lg font-semibold drop-shadow-sm">{title}</div>
          <CTAButton variant="light" onClick={onCTA} iconRight={<span>→</span>}>{cta.text}</CTAButton>
        </div>
      </div>
    </div>
  )
}


