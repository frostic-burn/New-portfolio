import type { Metadata } from "next"
import Image from "next/image"
import { Phone, Link as LinkIcon } from "lucide-react"
import { SearchHeader } from "@/components/search-header"
import { SiteFooter } from "@/components/site-footer"
import { RelatedSearches } from "@/components/related-searches"
import { profile, contactDetails, relatedByPage } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Contact — Atinderpal Singh",
  description: "Get in touch with Atinderpal Singh — email, phone, LinkedIn, and GitHub.",
}

const FALLBACK_ICON: Record<string, { icon: typeof Phone; color: string }> = {
  Phone: { icon: Phone, color: "#34a853" },
  Portfolio: { icon: LinkIcon, color: "#4285f4" },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SearchHeader query="" />

      <main className="flex-1 max-w-[700px] w-full mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-[26px] sm:text-[28px] font-normal text-[#202124] leading-tight">
          Contact {profile.name}
        </h1>

        <div className="mt-6 flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0 bg-[#f8f9fa]">
            <Image src={profile.avatarUrl} alt={profile.name} fill className="object-cover" unoptimized />
          </div>
          <p className="text-[14px] text-[#3c4043] leading-relaxed">
            I'm always excited to discuss new opportunities, innovative projects, or just chat about technology.
            Whether you're into IoT, full-stack dev, or embedded systems — let's connect. I usually respond within
            24–48 hours.
          </p>
        </div>

        <div className="mt-8 border border-[#ebebeb] rounded-xl divide-y divide-[#ebebeb]">
          {contactDetails.map(({ type, value, href, iconSrc, external }) => {
            const fallback = FALLBACK_ICON[type]
            const isLink = href.length > 0

            return (
              <div key={type} className="flex items-center gap-4 px-5 py-4">
                {iconSrc ? (
                  <Image src={iconSrc} alt="" width={22} height={22} className="flex-shrink-0" unoptimized />
                ) : fallback ? (
                  <fallback.icon className="w-5 h-5 flex-shrink-0" style={{ color: fallback.color }} aria-hidden="true" />
                ) : null}
                <div className="min-w-0">
                  <p className="text-[12px] text-[#5f6368] uppercase tracking-wide">{type}</p>
                  {isLink ? (
                    <a
                      href={href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="text-[14px] text-[#1a0dab] hover:underline break-all"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="text-[14px] text-[#3c4043] break-all">{value}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-10">
          <RelatedSearches items={relatedByPage.contact} />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
