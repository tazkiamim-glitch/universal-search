"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, BookOpen, Inbox, Bot } from "lucide-react"

const tabs = [
  { href: "/", label: "হোম", icon: Home },
  { href: "/courses", label: "কোর্স", icon: BookOpen },
  { href: "/inbox", label: "ইনবক্স", icon: Inbox },
  { href: "/ai", label: "শিখো AI", icon: Bot },
]

export default function BottomTabs() {
  const pathname = usePathname()
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-black/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto w-full max-w-[480px] px-1 py-2 flex items-center justify-around">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link key={href} href={href} className="flex flex-col items-center gap-1 px-3 py-1">
              <Icon className={`h-5 w-5 ${active ? "text-pink-600" : "text-slate-500"}`} />
              <span className={`text-xs ${active ? "text-pink-600" : "text-slate-500"}`}>{label}</span>
              <span className={`block h-0.5 w-8 rounded-full ${active ? "bg-pink-600" : "bg-transparent"}`} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}


