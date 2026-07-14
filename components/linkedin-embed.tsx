import type { LinkedInEmbed as LinkedInEmbedData } from "@/lib/site-data"

export function LinkedInEmbed({ embed, title }: { embed: LinkedInEmbedData; title: string }) {
  return (
    <div className="max-w-full">
      <iframe
        src={embed.url}
        height={embed.height}
        width={embed.width}
        style={{ maxWidth: "100%" }}
        title={title}
        allowFullScreen
      />
      {embed.caption && <p className="mt-2 text-[13px] text-[#3c4043] leading-relaxed max-w-[504px]">{embed.caption}</p>}
    </div>
  )
}
