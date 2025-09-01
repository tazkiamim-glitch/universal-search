"use client"
import { useSearchParams } from "next/navigation"
import { useState, useEffect, useCallback } from "react"
import SearchEntryScreen from "@/components/search/SearchEntryScreen"
import SearchResultsScreen from "@/components/search/SearchResultsScreen"
import SearchSection from "@/components/search/SearchSection"
import SearchResultCard, { VideoResultCard } from "@/components/search/SearchResultCard"
import FloatingAIButton from "@/components/ui/FloatingAIButton"
import { Button } from "@/components/ui/button"
import { Bot } from "lucide-react"
import { Content } from "@/lib/search/types"
import { mockQueryResults } from "@/lib/search/mockQueryResults"
import { VideoCard } from "@/components/search/cards/VideoCard"
import { ContentCard } from "@/components/search/cards/ContentCard"
import { TestCard } from "@/components/search/cards/TestCard"

const RECENTS_KEY = "recentSearches"
const MAX_RECENTS = 8

const trendingSeeds = [
  "Biology all",
  "Photosynthesis", 
  "নিউটনের গতি-সূত্র",
  "Quadratic Roots",
  "বাংলা ১ম পত্র",
  "Algebra",
]

const shortcuts = [
  "Biology videos",
  "গণিত notes",
  "Physics classes", 
  "Admission model test",
  "Photosynthesis quiz",
]

export default function Page() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams?.get("q") ?? ""
  
  const [searchState, setSearchState] = useState<{ query: string; results: Content[] }>({ query: initialQuery, results: [] })
  const [activeTab, setActiveTab] = useState("All")
  const [recents, setRecents] = useState<string[]>([])
  const [clickedItem, setClickedItem] = useState<string | null>(null)

  // Initialize recent searches
  useEffect(() => {
    try {
      const raw = localStorage.getItem(RECENTS_KEY)
      if (raw) setRecents(JSON.parse(raw))
    } catch {}
  }, [])

  const persistRecent = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) return
    setRecents(prev => {
      const next = [searchQuery, ...prev.filter(x => x !== searchQuery)].slice(0, MAX_RECENTS)
      try { localStorage.setItem(RECENTS_KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  const handleSearch = useCallback((searchQuery: string) => {
    const trimmed = (searchQuery || "").trim()
    const results = mockQueryResults.get(trimmed) ?? []
    setSearchState({ query: trimmed, results })
    persistRecent(trimmed)
    setActiveTab("All")
  }, [persistRecent])

  const flashAndRun = useCallback((label: string) => {
    setClickedItem(label)
    setTimeout(() => setClickedItem(null), 220)
    handleSearch(label)
  }, [handleSearch])

  useEffect(() => {
    if (initialQuery.trim()) {
      // Populate results if the page was loaded with a query param
      const results = mockQueryResults.get(initialQuery.trim()) ?? []
      setSearchState({ query: initialQuery.trim(), results })
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const showWelcome = searchState.query.trim().length === 0
  const isBiologyAll = searchState.query.trim().toLowerCase() === "biology all"

  const renderItem = (item: Content) => {
    const videoTypes: Content["type"][] = ["LIVE_CLASS","RECORDED_CLASS","ANIMATED_VIDEO","GUIDELINE_VIDEO","STORY"]
    const testTypes: Content["type"][] = ["QUIZ","CQ_EXAM","MODEL_TEST","LIVE_EXAM"]
    if (videoTypes.includes(item.type)) {
      return <VideoCard key={item.id} item={item} />
    }
    if (testTypes.includes(item.type)) {
      return <TestCard key={item.id} item={item} />
    }
    return <ContentCard key={item.id} content={item} />
  }

  return (
    <div className="w-full">
          {showWelcome ? (
            <SearchEntryScreen
              query={searchState.query}
              onQueryChange={(q) => setSearchState((prev) => ({ ...prev, query: q }))}
              onSearch={handleSearch}
              recentSearches={recents}
              trendingSearches={trendingSeeds}
              quickShortcuts={shortcuts}
              clickedItem={clickedItem}
            />
          ) : (
            <SearchResultsScreen
              query={searchState.query}
              onQueryChange={(q) => setSearchState((prev) => ({ ...prev, query: q }))}
              onSearch={handleSearch}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            >
              {/* Render content based on active tab */}
              {activeTab === "All" && (
                <>
                {isBiologyAll ? (
                  <>
              {/* Topics Section */}
                  <SearchSection title="TOPICS" icon="💡" onSeeAll={() => setActiveTab("Topics")} itemCount={1}>
                <SearchResultCard
                  subtitle="জীববিজ্ঞান → অধ্যায় ৫: আলোক বিশ্লেষণ"
                  title="Biology All-in-one Demo"
                  query={searchState.query}
                />
              </SearchSection>

              {/* Live Classes Section */}
                  <SearchSection title="LIVE CLASSES" icon="🕒" onSeeAll={() => setActiveTab("Classes")} itemCount={1}>
                <VideoResultCard
                      thumbnail="/liveclass.webp"
                  title="Live Class – Biology All-in-..."
                  subtitle="8/30/2025, 10:08:31 PM"
                      watchCount="2.5 হাজার"
                  badge="Live"
                  badgeColor="red"
                      buttonText="Join"
                  buttonVariant="primary"
                  query={searchState.query}
                />
                  </SearchSection>

                                                                                           {/* Recorded Classes Section */}
                  <SearchSection title="RECORDED CLASSES" icon="▶️" onSeeAll={() => setActiveTab("Classes")} itemCount={1}>
                <VideoResultCard
                      thumbnail="/recordedclass.webp"
                      title="Recorded Class – Biology Ove..."
                      subtitle="45m"
                      watchCount="12.5 হাজার"
                  buttonText="Unlock"
                  buttonVariant="warning"
                  query={searchState.query}
                />
              </SearchSection>

                                                       {/* Animated Videos Section */}
                  <SearchSection title="ANIMATED VIDEOS" icon="🎬" onSeeAll={() => setActiveTab("Videos")} itemCount={1}>
                    <VideoResultCard
                      thumbnail="/animatedvideo.jpg"
                      title="Biology Animated Sampler"
                      subtitle="11m"
                      watchCount="8.3 হাজার"
                      buttonText="Watch"
                      buttonVariant="primary"
                      query={searchState.query}
                    />
                  </SearchSection>

                  {/* Smart Notes Section */}
                  <SearchSection title="SMART NOTES" icon="💬" onSeeAll={() => setActiveTab("Notes")} itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                          <div className="px-2 py-1 bg-purple-500 text-white text-xs font-bold rounded-md">Smart Note</div>
                        </div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology Smart Notes Index</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className="text-xs text-slate-500">1.2 হাজার</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                  </SearchSection>

                  {/* PDF Notes Section */}
                  <SearchSection title="PDF NOTES" icon="📄" onSeeAll={() => setActiveTab("Notes")} itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="text-center text-blue-600">
                          <div className="px-2 py-0.5 bg-blue-100 text-xs font-bold rounded-md mb-1">PDF</div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                        </div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology PDF Summary</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className="text-xs text-slate-500">856</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-full text-sm">Read</button>
                    </div>
                  </SearchSection>

                  {/* MCQ Practice Section */}
                  <SearchSection title="MCQ PRACTICE" icon="🧠" onSeeAll={() => setActiveTab("Tests")} itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <img 
                          src="/mcq.jfif" 
                          className="w-full h-full rounded-xl object-cover" 
                          alt="MCQ Practice"
                        />
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology Quiz Sampler (15Q - 20m)</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">3.4 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-full text-sm">Start</button>
                    </div>
                  </SearchSection>

                  {/* CQ / Written Section */}
                  <SearchSection title="CQ / WRITTEN" icon="✍️" onSeeAll={() => setActiveTab("Tests")} itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-md">CQ</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">CQ Exam – Plant Physiology (30m)</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">1.8 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                  </SearchSection>

                  {/* Model Tests / Live Exams Section */}
                  <SearchSection title="MODEL TESTS / LIVE EXAMS" icon="📊" onSeeAll={() => setActiveTab("Tests")} itemCount={2}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-md">Model</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Model Test – Biology Full Demo</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">5.2 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-md">Live</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Live Exam – Biology Mix</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">2.1 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-green-500 text-white font-semibold rounded-full text-sm">Join Now</button>
                    </div>
                  </SearchSection>
                  </>
                ) : (
                  <>
                    {searchState.results.length > 0 ? (
                      <>
                        {(() => {
                          const defs: {
                            key: string;
                            title: string;
                            icon: string;
                            types: Content["type"][];
                            tab: string;
                          }[] = [
                            { key: "live", title: "LIVE CLASSES", icon: "🕒", types: ["LIVE_CLASS"], tab: "Classes" },
                            { key: "recorded", title: "RECORDED CLASSES", icon: "▶️", types: ["RECORDED_CLASS"], tab: "Classes" },
                            { key: "animated", title: "ANIMATED VIDEOS", icon: "🎬", types: ["ANIMATED_VIDEO"], tab: "Videos" },
                            { key: "smart", title: "SMART NOTES", icon: "💬", types: ["SMART_NOTE"], tab: "Notes" },
                            { key: "pdf", title: "PDF NOTES", icon: "📄", types: ["PDF_NOTES"], tab: "Notes" },
                            { key: "mcq", title: "MCQ PRACTICE", icon: "🧠", types: ["QUIZ"], tab: "Tests" },
                            { key: "cq", title: "CQ / WRITTEN", icon: "✍️", types: ["CQ_EXAM"], tab: "Tests" },
                            { key: "modelLive", title: "MODEL TESTS / LIVE EXAMS", icon: "📊", types: ["MODEL_TEST", "LIVE_EXAM"], tab: "Tests" },
                          ]
                          return defs.map((def) => {
                            const items = searchState.results.filter((r) => def.types.includes(r.type))
                            if (items.length === 0) return null
                            return (
                              <SearchSection key={def.key} title={def.title} icon={def.icon} onSeeAll={() => setActiveTab(def.tab)} itemCount={items.length}>
                                <div className="space-y-3">
                                  {items.map((it) => renderItem(it))}
                                </div>
                              </SearchSection>
                            )
                          })
                        })()}
                      </>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-slate-500">No results found for '{searchState.query}'</p>
                      </div>
                    )}
                  </>
                )}
                </>
              )}

              {/* Videos Tab */}
              {activeTab === "Videos" && (
                <>
                  <SearchSection title="ANIMATED VIDEOS" icon="🎬" itemCount={1}>
                    <VideoResultCard
                      thumbnail="/animatedvideo.jpg"
                      title="Biology Animated Sampler"
                      subtitle="11m"
                      watchCount="8.3 হাজার"
                      buttonText="Watch"
                      buttonVariant="primary"
                      query={searchState.query}
                    />
                  </SearchSection>
                </>
              )}

              {/* Notes Tab */}
              {activeTab === "Notes" && (
                <>
                  <SearchSection title="SMART NOTES" icon="💬" itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="text-center">
                          <div className="px-2 py-1 bg-purple-500 text-white text-xs font-bold rounded-md">Smart Note</div>
                        </div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology Smart Notes Index</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className="text-xs text-slate-500">1.2 হাজার</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                  </SearchSection>

                  <SearchSection title="PDF NOTES" icon="📄" itemCount={1}>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="text-center text-blue-600">
                          <div className="px-2 py-0.5 bg-blue-100 text-xs font-bold rounded-md mb-1">PDF</div>
                          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
                        </div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology PDF Summary</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <p className="text-xs text-slate-500">856</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-full text-sm">Read</button>
                    </div>
                  </SearchSection>
                </>
              )}

                            {/* Classes Tab */}
              {activeTab === "Classes" && (
                <>
                  <SearchSection title="LIVE CLASSES" icon="🕒">
                <VideoResultCard
                  thumbnail="/liveclass.webp"
                  title="Live Class – Biology All-in-..."
                  subtitle="8/30/2025, 10:08:31 PM"
                  watchCount="2.5 হাজার"
                  badge="Live"
                  badgeColor="red"
                  buttonText="Join"
                  buttonVariant="primary"
                  query={searchState.query}
                />
              </SearchSection>

              <SearchSection title="RECORDED CLASSES" icon="▶️">
                <VideoResultCard
                  thumbnail="/recordedclass.webp"
                  title="Recorded Class – Biology Ove..."
                  subtitle="45m"
                  watchCount="12.5 হাজার"
                  buttonText="Unlock"
                  buttonVariant="warning"
                  query={searchState.query}
                />
              </SearchSection>
                </>
              )}

              {/* Tests Tab */}
              {activeTab === "Tests" && (
                <>
                  <SearchSection title="MCQ PRACTICE" icon="🧠">
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <img 
                          src="/mcq.jfif" 
                          className="w-full h-full rounded-xl object-cover" 
                          alt="MCQ Practice"
                        />
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Biology Quiz Sampler (15Q - 20m)</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">3.4 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-full text-sm">Start</button>
                    </div>
                  </SearchSection>

                  <SearchSection title="CQ / WRITTEN" icon="✍️">
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-teal-100 text-teal-800 text-xs font-bold rounded-md">CQ</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">CQ Exam – Plant Physiology (30m)</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">1.8 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                  </SearchSection>

                  <SearchSection title="MODEL TESTS / LIVE EXAMS" icon="📊">
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-orange-100 text-orange-800 text-xs font-bold rounded-md">Model</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Model Test – Biology Full Demo</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">5.2 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-yellow-400 text-yellow-900 font-semibold rounded-full text-sm">Unlock</button>
                    </div>
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-3 ring-1 ring-slate-200/50 shadow-sm">
                      <div className="relative flex-shrink-0 w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center">
                        <div className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-md">Live</div>
                      </div>
                      <div className="flex-grow space-y-1">
                        <h4 className="font-bold text-slate-800">Live Exam – Biology Mix</h4>
                        <div className="flex items-center gap-1">
                          <svg className="w-3 h-3 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          <p className="text-xs text-slate-500">2.1 হাজার অংশগ্রহণ</p>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-green-500 text-white font-semibold rounded-full text-sm">Join Now</button>
                    </div>
                  </SearchSection>
                </>
              )}

              {/* Topics Tab */}
              {activeTab === "Topics" && (
                <SearchSection title="TOPICS" icon="✨">
                  <SearchResultCard
                    icon="💡"
                    subtitle="জীববিজ্ঞান → অধ্যায় ৫: আলোক বিশ্লেষণ"
                    title="Biology All-in-one Demo"
                    query={searchState.query}
                  />
                </SearchSection>
              )}

              {/* Chapters Tab */}
              {activeTab === "Chapters" && (
                <div className="text-center py-8">
                  <p className="text-slate-500">No chapters found for this search.</p>
                </div>
              )}
            </SearchResultsScreen>
          )}
          
          {/* Floating AI Button - only show on search results screen */}
          {!showWelcome && <FloatingAIButton />}
    </div>
  )
}


