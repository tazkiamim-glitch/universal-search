"use client"
import DynamicSearchPrompt from "@/components/layout/DynamicSearchPrompt"
import TopBar from "@/components/layout/TopBar"

export default function SearchResultPage() {
  return (
    <>
      <TopBar variant="inner" title="Search Results" />
      <div className="p-4">
        <DynamicSearchPrompt />
        {/* Placeholder for search results */}
        <div className="mt-4 text-slate-500">
          Search results will appear here.
        </div>
      </div>
    </>
  )
}
