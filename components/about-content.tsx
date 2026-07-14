import { ProfileSidebar } from "@/components/profile-sidebar"
import { FaqAccordion } from "@/components/faq-accordion"
import { RelatedSearches } from "@/components/related-searches"
import { ProjectVideosList } from "@/components/project-videos-list"
import { portfolioData } from "@/lib/portfolio-data"
import { faqData, relatedByPage, profile } from "@/lib/site-data"

const workExperience = portfolioData.filter((item) => item.category === "experience")

export function AboutContent({ id }: { id?: string }) {
  return (
    <main id={id} className="flex-1 max-w-[900px] w-full mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 min-w-0">
          <h1 className="text-[26px] sm:text-[28px] font-normal text-[#202124] leading-tight">
            {profile.name}: {profile.headline}
          </h1>
          <p className="mt-3 text-[14px] text-[#3c4043] leading-relaxed">
            A CSE student at Chandigarh University (2024–2028) with a huge interest in technology, problem-solving,
            and AI innovation. I love working on projects that bridge software and hardware, focusing on automation,
            IoT, and system optimization — building tech that solves real problems in how we live, work, and interact
            with technology.
          </p>

          <section className="mt-8">
            <h2 className="text-[20px] font-normal text-[#202124] mb-4">Work Experience</h2>
            <div className="space-y-5">
              {workExperience.map((job) => (
                <div key={job.id}>
                  <p className="text-[14px] font-medium text-[#202124]">{job.title}</p>
                  <p className="mt-1 text-[13px] text-[#3c4043] leading-relaxed">{job.description}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-8 border-t border-[#ebebeb] pt-4">
            <ProjectVideosList />
          </div>

          <div className="mt-8">
            <FaqAccordion items={faqData} />
          </div>

          <div className="mt-4">
            <RelatedSearches items={relatedByPage.about} />
          </div>
        </div>

        <ProfileSidebar />
      </div>
    </main>
  )
}
