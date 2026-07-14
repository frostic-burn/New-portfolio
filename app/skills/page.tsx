import type { Metadata } from "next"
import Image from "next/image"
import { SearchHeader } from "@/components/search-header"
import { SiteFooter } from "@/components/site-footer"
import { RelatedSearches } from "@/components/related-searches"
import { skillIcons, relatedByPage } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Skills — Atinderpal Singh",
  description: "Technical skills of Atinderpal Singh: languages, tools, and areas of interest.",
}

const skillGroups = [
  {
    title: "Languages",
    description: "JavaScript, TypeScript, Python, C/C++, Java, Kotlin, HTML5, CSS3.",
  },
  {
    title: "Developer Tools",
    description: "VS Code, Git, Docker, Arduino IDE, Postman, Firebase.",
  },
  {
    title: "Areas of Interest",
    description: "Full-Stack Dev, IoT Devices, Embedded Systems, Robotics, Machine Learning, Mobile Dev, API Development.",
  },
]

export default function SkillsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SearchHeader query="" />

      <main className="flex-1 max-w-[900px] w-full mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-[26px] sm:text-[28px] font-normal text-[#202124] leading-tight">Skills</h1>
        <p className="mt-3 text-[14px] text-[#3c4043] leading-relaxed max-w-[640px]">
          I enjoy building everything from IoT prototypes to full-stack web apps, and I'm always picking up new
          tools along the way. Here's what I work with most.
        </p>

        <section className="mt-8 grid sm:grid-cols-3 gap-6">
          {skillGroups.map(({ title, description }) => (
            <div key={title}>
              <h2 className="text-[15px] font-medium text-[#202124] mb-2">{title}</h2>
              <p className="text-[13px] text-[#3c4043] leading-relaxed">{description}</p>
            </div>
          ))}
        </section>

        <section className="mt-10 border-t border-[#ebebeb] pt-6">
          <h2 className="text-[20px] font-normal text-[#202124] mb-4">Toolbox</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {skillIcons.map(({ title, href, src }) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[#ebebeb] hover:shadow-md hover:border-[#dadce0] transition-shadow"
              >
                <Image src={src} alt="" width={40} height={40} unoptimized />
                <span className="text-[12px] text-[#3c4043] text-center">{title}</span>
              </a>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <RelatedSearches items={relatedByPage.skills} />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
