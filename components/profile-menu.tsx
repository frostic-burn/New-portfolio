"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Github, Linkedin, UserRound } from "lucide-react"
import { profile } from "@/lib/site-data"

export function ProfileMenu() {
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
        aria-label={`Account: ${profile.name}`}
        onClick={() => setOpen((v) => !v)}
        className="block w-9 h-9 rounded-full overflow-hidden border-2 border-transparent hover:border-[#dadce0] flex-shrink-0"
      >
        <Image
          src={profile.avatarUrl}
          alt=""
          width={36}
          height={36}
          className="w-full h-full object-cover"
          unoptimized
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Account"
          className="absolute right-0 top-full mt-2 w-[280px] bg-white border border-[#dadce0] rounded-2xl shadow-[0_4px_6px_rgba(32,33,36,0.28)] overflow-hidden z-50 text-center"
        >
          <div className="px-4 py-5 border-b border-[#ebebeb]">
            <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-2">
              <Image
                src={profile.avatarUrl}
                alt=""
                width={64}
                height={64}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <p className="text-[15px] text-black font-medium">{profile.name}</p>
            <p className="text-[13px] text-[#5f6368]">{profile.email}</p>
          </div>

          <Link
            href="/"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-5 py-3 text-[13px] text-[#3c4043] hover:bg-[#f8f9fa] border-b border-[#ebebeb]"
          >
            <UserRound className="w-4 h-4 text-[#5f6368]" aria-hidden="true" />
            More about me
          </Link>

          <div className="flex items-center justify-center gap-4 px-5 py-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              className="flex items-center gap-1.5 text-[13px] text-[#3c4043] hover:underline"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              GitHub
            </a>
            <span aria-hidden="true" className="text-[#dadce0]">
              ·
            </span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              className="flex items-center gap-1.5 text-[13px] text-[#3c4043] hover:underline"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
