import Link from "next/link"
import type { SearchResult as SearchResultType } from "@/lib/portfolio-data"

interface SearchResultProps {
  result: SearchResultType
}

export function SearchResult({ result }: SearchResultProps) {
  const isExternal = Boolean(result.externalUrl) && !result.externalUrl?.startsWith("mailto:")

  return (
    <article className="max-w-[600px] mb-7">
      {/* URL - green classic style */}
      <cite className="text-[13px] text-[#006621] not-italic block mb-1 truncate">{result.url}</cite>

      {/* Title */}
      <h3 className="text-[18px] sm:text-[20px] leading-snug mb-1 font-normal">
        {result.externalUrl ? (
          // External link (mailto, GitHub, LinkedIn, etc.) — opens directly
          <a
            href={result.externalUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-[#1a0dab] hover:underline visited:text-[#660099]"
          >
            {result.title}
            {isExternal && <span className="sr-only"> (opens in new tab)</span>}
          </a>
        ) : (
          // Internal link — opens detail page
          <Link href={`/detail/${result.id}`} className="text-[#1a0dab] hover:underline visited:text-[#660099]">
            {result.title}
          </Link>
        )}
      </h3>

      {/* Description */}
      <p className="text-[13px] text-[#545454] leading-[1.5]">{result.description}</p>
    </article>
  )
}
