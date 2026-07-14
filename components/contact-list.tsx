import Image from "next/image"
import { Phone, Link as LinkIcon } from "lucide-react"
import type { ContactDetail } from "@/lib/site-data"

// Falls back to a colored lucide icon for entries with no brand logo asset
const FALLBACK_ICON: Record<string, { icon: typeof Phone; color: string }> = {
  Phone: { icon: Phone, color: "#34a853" },
  Portfolio: { icon: LinkIcon, color: "#4285f4" },
}

export function ContactList({ items, className = "" }: { items: ContactDetail[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map(({ type, value, href, iconSrc, external }) => {
        const fallback = FALLBACK_ICON[type]
        const isLink = href.length > 0

        return (
          <li key={type} className="flex items-center gap-3">
            {iconSrc ? (
              <Image src={iconSrc} alt="" width={20} height={20} className="flex-shrink-0" unoptimized />
            ) : fallback ? (
              <fallback.icon className="w-5 h-5 flex-shrink-0" style={{ color: fallback.color }} aria-hidden="true" />
            ) : null}

            {isLink ? (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="text-[13px] text-[#1a0dab] hover:underline break-all"
              >
                {value}
              </a>
            ) : (
              <span className="text-[13px] text-[#3c4043] break-all">{value}</span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
