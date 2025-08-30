"use client"
import SubjectGrid from "@/components/sections/SubjectGrid"
import { subjectsByProgram } from "@/lib/mock/courses"
import { Search } from "lucide-react"
import { useRouter } from "next/navigation"
import { use } from "react"

export default function ProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const { id } = use(params)
  const subjects = subjectsByProgram[id] || []
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">ক্লাস ১০ – SSC ’26 বিজ্ঞান</h1>
        <button
          aria-label="Search"
          onClick={() => router.push("/search")}
          className="p-1.5 rounded-full ring-1 ring-gray-300 text-gray-700 hover:bg-gray-50 active:scale-95 transition"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>
      <div className="mt-1 inline-flex items-center gap-2 text-sm">
        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">কোয়ার্টার ৩</span>
        <span className="text-slate-500">জুলাই ২৫ – সেপ্টেম্বর ২৫</span>
      </div>
      <button className="w-full rounded-xl bg-blue-600 text-white py-3 shadow">
        কোয়ার্টারের সিলেবাস দেখো না →
      </button>
      <SubjectGrid subjects={subjects} />
    </div>
  )
}


