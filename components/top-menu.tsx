import { AppsMenu } from "./apps-menu"
import { ProfileMenu } from "./profile-menu"
import { profile } from "@/lib/site-data"

// Mirrors the gfolio reference site's top-right cluster: Email, GitHub,
// the apps grid, then the account avatar.
export function TopMenu() {
  return (
    <div className="flex items-center gap-4 flex-shrink-0">
      <a href={`mailto:${profile.email}`} className="hidden sm:inline text-[13px] text-[#1a0dab] hover:underline">
        Email
      </a>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden sm:inline text-[13px] text-[#1a0dab] hover:underline"
      >
        GitHub
      </a>
      <AppsMenu />
      <ProfileMenu />
    </div>
  )
}
