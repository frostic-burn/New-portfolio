"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { LayoutGrid, Search, Mail } from "lucide-react"
import { appsMenu } from "@/lib/site-data"

export function AppsMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    document.addEventListener("keydown", handleKey)
    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Browse sections"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center justify-center w-10 h-10 rounded-full text-[#5f6368] hover:bg-[#eee]"
      >
        <LayoutGrid className="w-5 h-5" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Sections"
          className="absolute right-[-10px] top-[57px] w-[300px] bg-white border border-[#eee] rounded-[10px] shadow-[1px_1px_5px_0_rgba(0,0,0,0.15)] p-5 z-50"
        >
          <div className="grid grid-cols-3 justify-between gap-y-2.5">
            {appsMenu.map(({ label, href, external, icon }) => {
              const content = (
                <>
                  {icon ? (
                    <Image src={icon} alt="" width={35} height={35} className="mx-auto mt-2.5" unoptimized />
                  ) : (
                    <span className="flex items-center justify-center h-[35px] mt-2.5">
                      {label === "Search" ? (
                        <Search className="w-6 h-6 text-[#5f6368]" aria-hidden="true" />
                      ) : (
                        <Mail className="w-6 h-6 text-[#5f6368]" aria-hidden="true" />
                      )}
                    </span>
                  )}
                  <p className="text-[#202124] text-[14px] leading-[18px] mt-1 mb-2.5 truncate">{label}</p>
                </>
              )
              const itemClass =
                "w-[84px] text-center rounded-lg no-underline text-[#555] mb-2.5 hover:bg-[#edf7fc]"

              return external || href.startsWith("mailto:") ? (
                <a
                  key={label}
                  role="menuitem"
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className={itemClass}
                  onClick={() => setOpen(false)}
                >
                  {content}
                </a>
              ) : (
                <Link key={label} role="menuitem" href={href} className={itemClass} onClick={() => setOpen(false)}>
                  {content}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
