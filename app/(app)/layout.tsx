"use client"
import TopBar from "@/components/layout/TopBar"
import SearchRow from "@/components/layout/SearchRow"
import BottomTabs from "@/components/layout/BottomTabs"
import React from "react"
import { usePathname } from "next/navigation"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const showSearchRow = pathname === "/"
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <TopBar />
      {showSearchRow && <SearchRow />}
      <main className="flex-1 pb-20">
        <div className="mx-auto w-full max-w-[480px] px-4">
          {children}
        </div>
      </main>
      <BottomTabs />
    </div>
  )
}


