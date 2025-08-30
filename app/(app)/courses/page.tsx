"use client"
import MyCourses from "@/components/sections/MyCourses"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CoursesPage() {
  const router = useRouter()
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">কোর্স</h1>
        <button
          aria-label="Search"
          onClick={() => router.push("/search")}
          className="p-1.5 rounded-full ring-1 ring-gray-300 text-gray-700 hover:bg-gray-50 active:scale-95 transition"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
      <MyCourses />
    </div>
  )
}


