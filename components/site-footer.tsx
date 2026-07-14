import Link from "next/link"
import { profile } from "@/lib/site-data"

// Mirrors the gfolio reference site's homepage footer: two link clusters,
// no border/background chrome — just plain text links like a search engine footer.
export function SiteFooter() {
  return (
    <footer className="py-6 px-4">
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px]">
        <Link href="/" className="text-[#1a0dab] hover:underline">
          About
        </Link>
        <Link href="/projects" className="text-[#1a0dab] hover:underline">
          Projects
        </Link>
        <Link href="/search?q=writing" className="text-[#1a0dab] hover:underline">
          Blog
        </Link>
        <a href={`mailto:${profile.email}`} className="text-[#1a0dab] hover:underline">
          Email
        </a>
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px]">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-[#1a0dab] hover:underline">
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#1a0dab] hover:underline">
          LinkedIn
        </a>
        <a href={`mailto:${profile.email}`} className="text-[#1a0dab] hover:underline">
          Email
        </a>
      </div>
    </footer>
  )
}
