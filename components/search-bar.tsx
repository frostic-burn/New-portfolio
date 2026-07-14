"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Clock, Search as SearchIcon, X } from "lucide-react"
import { searchSuggestions } from "@/lib/portfolio-data"
import { recentSearches as defaultRecentSearches } from "@/lib/site-data"

interface SearchBarProps {
  initialQuery?: string
  autoFocus?: boolean
}

export function SearchBar({ initialQuery = "", autoFocus = false }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [recentSearches, setRecentSearches] = useState(defaultRecentSearches)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Recent-search history (clock icon, like Google) shows when the box is
  // empty; typed-text completions (magnifier icon) show once there's a query
  const isRecentMode = query.length === 0
  const filteredSuggestions = isRecentMode
    ? recentSearches
    : searchSuggestions.filter((suggestion) => suggestion.toLowerCase().includes(query.toLowerCase())).slice(0, 8)

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  const handleSearch = (searchQuery: string) => {
    const trimmed = searchQuery.trim()
    if (trimmed) {
      setShowSuggestions(false)
      router.push(`/search?q=${encodeURIComponent(trimmed)}`)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev < filteredSuggestions.length - 1 ? prev + 1 : prev))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (selectedIndex >= 0) {
        handleSearch(filteredSuggestions[selectedIndex])
      } else {
        handleSearch(query)
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col items-center">
      <div className="relative w-full">
        {/* Input + inline search icon */}
        <div className="relative flex items-center">
          <label htmlFor="portfolio-search-input" className="sr-only">
            Search portfolio
          </label>
          <input
            ref={inputRef}
            id="portfolio-search-input"
            type="text"
            autoComplete="off"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setSelectedIndex(-1)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            onKeyDown={handleKeyDown}
            className="w-full bg-white text-black rounded-full
              border border-[#dfe1e5]
              hover:shadow-[0_1px_6px_rgba(32,33,36,0.28)]
              focus:outline-none focus:border-transparent focus:shadow-[0_1px_6px_rgba(32,33,36,0.28)]
              pl-4 pr-11 py-2 text-[14px]"
          />

          {/* Search icon button — right side of input */}
          <button
            type="submit"
            aria-label="Search"
            className="absolute right-0 top-0 bottom-0 flex items-center justify-center
              text-[#9aa0a6] hover:text-[#4285f4] transition-colors px-3"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <ul
            aria-label="Search suggestions"
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#dfe1e5] rounded-2xl shadow-[0_4px_6px_rgba(32,33,36,0.28)] overflow-hidden z-50"
          >
            {isRecentMode && (
              <li className="px-4 py-2 text-[11px] uppercase tracking-wide text-[#70757a]">Recent searches</li>
            )}
            {filteredSuggestions.map((suggestion, index) => (
              <li key={suggestion} className="group/item relative">
                <button
                  type="button"
                  aria-current={index === selectedIndex ? "true" : undefined}
                  // onMouseDown instead of onClick — fires BEFORE onBlur so the
                  // dropdown never disappears before the navigation happens
                  onMouseDown={(e) => {
                    e.preventDefault() // prevent input blur
                    handleSearch(suggestion)
                  }}
                  className={`w-full text-left px-4 py-2.5 text-[14px] flex items-center gap-3
                    ${index === selectedIndex ? "bg-[#eee]" : "hover:bg-[#f8f9fa]"}`}
                >
                  {isRecentMode ? (
                    <Clock className="w-4 h-4 text-[#9aa0a6] flex-shrink-0" aria-hidden="true" />
                  ) : (
                    <SearchIcon className="w-4 h-4 text-[#9aa0a6] flex-shrink-0" aria-hidden="true" />
                  )}
                  <span className="text-black flex-1">{suggestion}</span>
                </button>
                {isRecentMode && (
                  <button
                    type="button"
                    aria-label={`Remove "${suggestion}" from recent searches`}
                    onMouseDown={(e) => {
                      e.preventDefault()
                      setRecentSearches((prev) => prev.filter((s) => s !== suggestion))
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-[#9aa0a6] opacity-0 group-hover/item:opacity-100 hover:bg-[#e8eaed] hover:text-[#3c4043] focus-visible:opacity-100"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  )
}
