"use client"

import Link from "next/link"
import { GoogleLogo } from "./google-logo"
import { SearchBar } from "./search-bar"
import { categoryMap } from "@/lib/portfolio-data"

interface SearchHeaderProps {
  query: string
}

// Fixed display order for all portfolio categories
const CATEGORY_ORDER = ["about", "experience", "projects", "writing", "contact"]

// Detect which category the current query maps to
function detectCategory(query: string): string | null {
  const lower = query.toLowerCase().trim()
  for (const [category, keywords] of Object.entries(categoryMap)) {
    if (keywords.some((kw) => lower.includes(kw))) return category
  }
  return null
}

// Pretty-print category names for tabs
const CATEGORY_LABELS: Record<string, string> = {
  about: "About",
  experience: "Experience",
  projects: "Projects",
  writing: "Writing",
  contact: "Contact",
}

export function SearchHeader({ query }: SearchHeaderProps) {
  const currentCategory = detectCategory(query)

  // Build the 4 "other" tabs in circular order, excluding the current one
  const otherCategories = currentCategory
    ? CATEGORY_ORDER.filter((c) => c !== currentCategory)
    : CATEGORY_ORDER.slice(1)

  return (
    <header className="bg-[#f2f2f2] border-b border-[#dadce0]">
      <div className="flex items-center gap-6 px-6 py-3">
        <Link href="/" className="flex-shrink-0">
          <GoogleLogo size="small" />
        </Link>
        <div className="flex-1 max-w-[572px]">
          <SearchBar initialQuery={query} compact />
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex gap-0 pl-[180px] border-t border-[#ebebeb]">
        {/* Active tab — matched category name, or "All" if no match */}
        <span className="px-3 py-2 text-[13px] text-[#1a0dab] border-b-2 border-[#1a0dab] bg-white cursor-default">
          {currentCategory ? CATEGORY_LABELS[currentCategory] : "All"}
        </span>

        {/* The other 4 portfolio categories as clickable navigation */}
        {otherCategories.map((cat) => (
          <Link
            key={cat}
            href={`/search?q=${cat}`}
            className="px-3 py-2 text-[13px] text-[#5f6368] hover:text-black"
          >
            {CATEGORY_LABELS[cat]}
          </Link>
        ))}
      </nav>
    </header>
  )
}
