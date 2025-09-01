"use client"
import SearchInput from "./SearchInput"
import SearchChip from "./SearchChip"

interface SearchEntryScreenProps {
  query: string
  onQueryChange: (query: string) => void
  onSearch: (query: string) => void
  recentSearches: string[]
  trendingSearches: string[]
  quickShortcuts: string[]
  clickedItem?: string | null
}

export default function SearchEntryScreen({
  query,
  onQueryChange,
  onSearch,
  recentSearches,
  trendingSearches,
  quickShortcuts,
  clickedItem
}: SearchEntryScreenProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  const handleChipClick = (text: string) => {
    onSearch(text)
  }

  return (
    <div className="w-full p-4 space-y-8">
      {/* Search Input */}
      <form onSubmit={handleSubmit}>
        <SearchInput 
          value={query}
          onChange={onQueryChange}
          placeholder="খুঁজুন বিষয়, অধ্যায়, টপিক..."
        />
      </form>

      {/* Recent Searches Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Recent Searches</h3>
        <div className="flex flex-wrap gap-2">
          {recentSearches.length === 0 ? (
            <div className="text-sm text-slate-500">Searches you make will appear here</div>
          ) : (
            recentSearches.map((search, index) => (
              <SearchChip
                key={`recent-${index}`}
                onClick={() => handleChipClick(search)}
                variant="recent"
                flash={clickedItem === search}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="text-slate-500"
                >
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
                <span className="text-sm font-medium text-slate-700">{search}</span>
              </SearchChip>
            ))
          )}
        </div>
      </section>

      {/* Trending Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Trending</h3>
        <div className="flex flex-wrap gap-2">
          {trendingSearches.map((trend, index) => (
            <SearchChip
              key={`trending-${index}`}
              onClick={() => handleChipClick(trend)}
              variant="trending"
              flash={clickedItem === trend}
            >
              <span>🔥</span>
              <span className="text-sm font-medium text-slate-700">{trend}</span>
            </SearchChip>
          ))}
        </div>
      </section>

      {/* Quick Shortcuts Section */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Quick Shortcuts</h3>
        <div className="flex flex-wrap gap-2">
          {quickShortcuts.map((shortcut, index) => (
            <SearchChip
              key={`shortcut-${index}`}
              onClick={() => handleChipClick(shortcut)}
              variant="shortcut"
              flash={clickedItem === shortcut}
            >
              <span className="text-sm font-medium text-slate-700">{shortcut}</span>
            </SearchChip>
          ))}
        </div>
      </section>
    </div>
  )
}
