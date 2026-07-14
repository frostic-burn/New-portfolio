import type { Metadata } from "next"
import Link from "next/link"
import { SearchHeader } from "@/components/search-header"
import { SiteFooter } from "@/components/site-footer"
import { RelatedSearches } from "@/components/related-searches"
import { LinkedInEmbed } from "@/components/linkedin-embed"
import { TagList } from "@/components/tag-list"
import { portfolioData } from "@/lib/portfolio-data"
import { projectVideoEmbeds, relatedByPage } from "@/lib/site-data"

export const metadata: Metadata = {
  title: "Projects — Atinderpal Singh",
  description: "Personal projects by Atinderpal Singh spanning full-stack web, IoT, and computer vision.",
}

const projects = portfolioData.filter((item) => item.category === "projects")

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SearchHeader query="" />

      <main className="flex-1 max-w-[900px] w-full mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-[26px] sm:text-[28px] font-normal text-[#202124] leading-tight">Projects</h1>
        <p className="mt-3 text-[14px] text-[#3c4043] leading-relaxed max-w-[640px]">
          A mix of full-stack, IoT, and computer-vision projects — most of them born out of curiosity about how
          software and hardware can work together.
        </p>

        <div className="mt-8 space-y-10">
          {projects.map((project) => {
            const embed = projectVideoEmbeds[project.id]
            return (
              <article
                key={project.id}
                className="border-b border-[#ebebeb] pb-8 last:border-b-0 rounded-lg transition-colors hover:bg-[#f8f9fa] p-4 -m-4"
              >
                <cite className="text-[13px] text-[#006621] not-italic block mb-1 truncate">{project.url}</cite>
                <h2 className="text-[19px] leading-snug mb-2">
                  <Link href={`/detail/${project.id}`} className="text-[#1a0dab] hover:underline">
                    {project.title}
                  </Link>
                </h2>
                <p className="text-[13px] text-[#3c4043] leading-relaxed max-w-[640px]">{project.description}</p>

                {project.tags && <TagList items={project.tags} className="mt-3" />}

                {embed && (
                  <div className="mt-4">
                    <LinkedInEmbed embed={embed} title={`${project.title} demo video`} />
                  </div>
                )}

                <div className="mt-4 flex gap-4 flex-wrap">
                  <Link href={`/detail/${project.id}`} className="text-[13px] text-[#1a0dab] hover:underline">
                    View details →
                  </Link>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[13px] text-[#1a0dab] hover:underline"
                    >
                      Source code →
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-4">
          <RelatedSearches items={relatedByPage.projects} />
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
