import { Play, MoreVertical } from "lucide-react"
import { portfolioData } from "@/lib/portfolio-data"
import { projectVideoEmbeds, featuredProjectVideoIds } from "@/lib/site-data"

// Thumbnail is a live, scaled-down preview of the real LinkedIn embed rather
// than a static screenshot — same content, just shrunk to list-row size.
const THUMB_WIDTH = 124
const THUMB_HEIGHT = 72
const EMBED_WIDTH = 504
const EMBED_HEIGHT = 399
const SCALE = THUMB_WIDTH / EMBED_WIDTH

function toPostUrl(embedUrl: string) {
  return embedUrl.replace("/embed/feed", "/feed").split("?")[0]
}

export function ProjectVideosList() {
  const videos = featuredProjectVideoIds
    .map((id) => {
      const project = portfolioData.find((item) => item.id === id)
      const embed = projectVideoEmbeds[id]
      return project && embed ? { project, embed } : null
    })
    .filter((v): v is NonNullable<typeof v> => v !== null)

  if (videos.length === 0) return null

  return (
    <section>
      <div className="flex items-center gap-2 mb-1 pb-3 border-b border-[#ebebeb]">
        <Play className="w-4 h-4 text-[#5f6368] fill-current" aria-hidden="true" />
        <h2 className="text-[16px] font-normal text-[#202124] flex-1">Project videos</h2>
        <MoreVertical className="w-4 h-4 text-[#5f6368]" aria-hidden="true" />
      </div>

      {videos.map(({ project, embed }) => (
        <a
          key={project.id}
          href={toPostUrl(embed.url)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 py-3 border-b border-[#ebebeb] last:border-b-0 hover:bg-[#f8f9fa] -mx-2 px-2 rounded"
        >
          <div
            className="relative flex-shrink-0 rounded-lg overflow-hidden bg-[#f1f3f4]"
            style={{ width: THUMB_WIDTH, height: THUMB_HEIGHT }}
          >
            <iframe
              src={embed.url}
              tabIndex={-1}
              aria-hidden="true"
              style={{
                width: EMBED_WIDTH,
                height: EMBED_HEIGHT,
                transform: `scale(${SCALE})`,
                transformOrigin: "top left",
                border: "none",
                pointerEvents: "none",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/90">
                <Play className="w-3.5 h-3.5 text-[#202124] fill-current ml-0.5" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[14px] text-[#1a0dab] leading-snug">{project.title}</p>
            <p className="mt-1 text-[12px] text-[#5f6368]">
              <span className="font-medium">LinkedIn.</span> Atinderpal Singh
            </p>
          </div>
        </a>
      ))}
    </section>
  )
}
