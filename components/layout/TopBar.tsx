"use client"
import Link from "next/link"

export default function TopBar() {
  return (
    <header
      className="sticky top-0 z-20 w-full bg-white border-b border-gray-200"
    >
      <div className="mx-auto max-w-[480px] flex items-center justify-between px-4 py-2">
        {/* Left brand */}
        <Link href="/" className="text-lg font-bold text-[#6C5CE7]">shikho</Link>

        {/* Center: class selector */}
        <div className="flex items-center">
          <button
            className="px-3 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-800 inline-flex items-center shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]"
          >
            ক্লাস ১০ – SSC ’26 বিজ্ঞান
            <svg className="ml-1 h-4 w-4 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
              <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"/>
            </svg>
          </button>
          <div className="w-3" />
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600" />
        </div>
      </div>
    </header>
  )
}


