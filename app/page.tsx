import { SearchHeader } from "@/components/search-header"
import { SiteFooter } from "@/components/site-footer"
import { AboutContent } from "@/components/about-content"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SearchHeader query="" />

      <AboutContent id="main-content" />

      <SiteFooter />
    </div>
  )
}
