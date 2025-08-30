"use client"
import { Search } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"

export default function SearchRow() {
  const router = useRouter()
  const [showHint, setShowHint] = useState(true)
  const [promptIndex, setPromptIndex] = useState(0)
  const [intro, setIntro] = useState(true)
  const [onboardingActive, setOnboardingActive] = useState(false)
  const prompts = useMemo(
    () => [
      "Search your thoughts…",
      "Find videos, notes, live classes…",
      "Stuck on Algebra? Type here!",
    ],
    [],
  )
  const colorClasses = useMemo(
    () => [
      "bg-gradient-to-r from-purple-500 to-pink-500",
      "bg-gradient-to-r from-sky-500 to-cyan-500",
      "bg-gradient-to-r from-emerald-500 to-teal-500",
      "bg-gradient-to-r from-amber-500 to-orange-500",
    ],
    [],
  )

  useEffect(() => {
    if (typeof window !== "undefined") {
      // onboarding window (soft glow/pulse for first few days)
      const key = "onboardingStart"
      const now = Date.now()
      const existing = window.localStorage.getItem(key)
      const start = existing ? Number(existing) : now
      if (!existing) window.localStorage.setItem(key, String(now))
      const days = (now - start) / (1000 * 60 * 60 * 24)
      setOnboardingActive(days < 3)

      // one-time intro micro motion
      const t = setTimeout(() => setIntro(false), 350)
      return () => clearTimeout(t)
    }
  }, [])

  // cycle prompts every few seconds
  useEffect(() => {
    if (!showHint) return
    const id = setInterval(() => setPromptIndex((i) => (i + 1) % prompts.length), 4000)
    return () => clearInterval(id)
  }, [showHint, prompts.length])

  const handleClick = () => {
    // keep the hint visible; no dismissal
    router.push("/search")
  }

  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="mx-auto max-w-[480px] px-4 py-2 flex items-center justify-end">
        {showHint && (
          <span
            className={`text-xs font-medium mr-2 transition-opacity duration-300 bg-clip-text text-transparent ${colorClasses[promptIndex % colorClasses.length]}`}
            key={promptIndex}
          >
            {prompts[promptIndex]}
          </span>
        )}
        <button
          aria-label="Search"
          onClick={handleClick}
          className={
            `p-1.5 rounded-full ring-1 ring-gray-300 text-gray-700 ` +
            `hover:bg-gray-50 active:scale-95 transition transform ` +
            `${intro ? "scale-110 rotate-6" : "scale-100 rotate-0"} ` +
            `${onboardingActive ? "animate-pulse" : ""}`
          }
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}


