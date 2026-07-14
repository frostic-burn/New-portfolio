"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"

interface SearchFooterProps {
  query: string
}

export function SearchFooter({ query }: SearchFooterProps) {
  const router = useRouter()

  const relatedSearches = ["about", "projects", "experience", "writing", "contact"].filter(
    (term) => term !== query.toLowerCase(),
  )

  return (
    <footer className="mt-auto">
      {/* Gooooogle Pagination */}
      <div className="flex items-center justify-center py-4">
        <Link href="/" style={{ fontFamily: "'Times New Roman', serif", fontSize: "28px", textDecoration: "none" }}>
          <span style={{ color: "#4285f4" }}>A</span>
          <span style={{ color: "#ea4335" }}>t</span>
          <span style={{ color: "#fbbc05" }}>i</span>
          <span style={{ color: "#4285f4" }}>n</span>
          <span style={{ color: "#34a853" }}>d</span>
          <span style={{ color: "#ea4335" }}>e</span>
          <span style={{ color: "#4285f4" }}>r</span>
        </Link>
      </div>

      {/* Page Numbers */}
      <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-4 pb-4 px-4 text-[13px]">
        <span aria-current="page" className="text-[#d93025] font-bold">
          1
        </span>
        <a
          href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1a0dab] hover:underline"
        >
          2
        </a>
        <Link href={`/search?q=${encodeURIComponent(query)}`} className="text-[#1a0dab] hover:underline">
          3
        </Link>
        <Link href={`/search?q=${encodeURIComponent(query)}`} className="text-[#1a0dab] hover:underline">
          4
        </Link>
        <Link href={`/search?q=${encodeURIComponent(query)}`} className="text-[#1a0dab] hover:underline">
          5
        </Link>
        <Link href={`/search?q=${encodeURIComponent(query)}`} className="text-[#1a0dab] hover:underline">
          Next &gt;
        </Link>
      </nav>

      {/* Related Searches */}
      <div className="border-t border-[#ebebeb] py-4 px-4 sm:pl-[180px]">
        <p className="text-[13px] text-[#70757a] mb-3">
          Searches related to &quot;{query}&quot;
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-[500px]">
          {relatedSearches.slice(0, 6).map((term) => (
            <button
              key={term}
              onClick={() => router.push(`/search?q=${term}`)}
              className="text-left text-[13px] text-[#1a0dab] hover:underline flex items-center gap-2"
            >
              <svg className="w-4 h-4 text-[#9aa0a6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {term} atinderpal singh
            </button>
          ))}
        </div>
      </div>

      {/* Footer - full width */}
      <div className="bg-[#f2f2f2] border-t border-[#dadce0] px-4 sm:px-6 py-3">
        <div className="flex flex-wrap gap-4 text-[13px] text-[#70757a]">
          <button type="button" className="hover:underline">
            Help
          </button>
          <button type="button" className="hover:underline">
            Send feedback
          </button>
          <button type="button" className="hover:underline">
            Privacy
          </button>
          <button type="button" className="hover:underline">
            Terms
          </button>
        </div>
      </div>
    </footer>
  )
}
