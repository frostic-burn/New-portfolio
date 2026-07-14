import Link from "next/link"
import { GoogleLogo } from "./google-logo"
import { SearchBar } from "./search-bar"
import { SiteNav } from "./site-nav"
import { TopMenu } from "./top-menu"

interface SearchHeaderProps {
  query: string
}

export function SearchHeader({ query }: SearchHeaderProps) {
  return (
    <header className="bg-[#f2f2f2] border-b border-[#dadce0]">
      <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-6 py-3">
        <Link href="/" className="flex-shrink-0" aria-label="Atinder home">
          <GoogleLogo size="small" />
        </Link>
        <div className="flex-1 min-w-0 sm:max-w-[572px]">
          <SearchBar initialQuery={query} />
        </div>
        <div className="ml-auto flex-shrink-0">
          <TopMenu />
        </div>
      </div>

      <SiteNav query={query} />
    </header>
  )
}
