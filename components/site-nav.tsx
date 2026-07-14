"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteNav } from "@/lib/site-data"
import { categoryMap } from "@/lib/portfolio-data"

// On /search, figure out which category (if any) the query maps to, so the
// matching tab (e.g. "Writing" for a "publications" query) can light up
function detectCategory(query: string): string | null {
  const lower = query.toLowerCase().trim()
  for (const [category, keywords] of Object.entries(categoryMap)) {
    if (keywords.some((kw) => lower.includes(kw))) return category
  }
  return null
}

const CATEGORY_TO_HREF: Record<string, string> = {
  about: "/",
  projects: "/projects",
  writing: "/search?q=writing",
  contact: "/contact",
}

export function SiteNav({ query }: { query?: string }) {
  const pathname = usePathname()
  const activeSearchHref = pathname === "/search" && query ? CATEGORY_TO_HREF[detectCategory(query) ?? ""] : undefined

  return (
    <nav aria-label="Portfolio sections" className="flex gap-0 overflow-x-auto px-4 sm:px-6 border-t border-[#ebebeb]">
      {siteNav.map(({ label, href }) => {
        const [hrefPath] = href.split("?")
        const isActive = pathname === "/search" ? href === activeSearchHref : pathname === hrefPath

        return (
          <Link
            key={label}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`px-3 py-2.5 text-[13px] whitespace-nowrap border-b-2 ${
              isActive
                ? "text-[#1a0dab] border-[#1a0dab] font-medium"
                : "text-[#5f6368] border-transparent hover:text-black"
            }`}
          >
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
