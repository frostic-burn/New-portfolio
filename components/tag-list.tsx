// Google's classic four-color palette — used to give plain tag/skill lists a
// bit of color without falling back to bordered "chip" boxes
const ACCENTS = ["#4285f4", "#ea4335", "#fbbc05", "#34a853"]

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-2 text-[13px] text-[#3c4043]">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: ACCENTS[i % ACCENTS.length] }}
            aria-hidden="true"
          />
          {item}
        </li>
      ))}
    </ul>
  )
}
