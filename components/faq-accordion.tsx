import { MoreVertical } from "lucide-react"
import type { FaqItem } from "@/lib/site-data"

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <section className="border-t border-[#ebebeb] pt-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-[20px] font-normal text-[#202124]">People also ask</h2>
        <MoreVertical className="w-5 h-5 text-[#5f6368]" aria-hidden="true" />
      </div>
      <div>
        {items.map(({ question, answer }) => (
          <details key={question} className="group border-b border-[#ebebeb] py-3">
            <summary className="flex items-center justify-between cursor-pointer text-[14px] text-[#202124] list-none">
              {question}
              <span className="text-[#5f6368] transition-transform group-open:rotate-180" aria-hidden="true">
                ▾
              </span>
            </summary>
            <p className="mt-2 text-[13px] text-[#3c4043] leading-relaxed">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
