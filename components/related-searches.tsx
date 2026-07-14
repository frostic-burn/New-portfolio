import Link from "next/link"
import { Search } from "lucide-react"
import type { RelatedSearchItem } from "@/lib/site-data"

export function RelatedSearches({ items }: { items: RelatedSearchItem[] }) {
  return (
    <section className="border-t border-[#ebebeb] pt-4 pb-2">
      <h2 className="text-[13px] text-[#70757a] mb-3">Related searches</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
        {items.map(({ text, href }) => {
          const isExternal = href.startsWith("http")
          const className =
            "text-left text-[14px] text-[#1a0dab] hover:underline flex items-center gap-2 capitalize"
          const content = (
            <>
              <Search className="w-4 h-4 text-[#9aa0a6]" aria-hidden="true" />
              {text}
            </>
          )
          return isExternal ? (
            <a key={text} href={href} target="_blank" rel="noopener noreferrer" className={className}>
              {content}
            </a>
          ) : (
            <Link key={text} href={href} className={className}>
              {content}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
