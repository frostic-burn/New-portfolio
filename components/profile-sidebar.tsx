import Image from "next/image"
import { ContactList } from "@/components/contact-list"
import { profile, contactDetails } from "@/lib/site-data"

export function ProfileSidebar() {
  return (
    <aside className="w-full lg:w-[280px] flex-shrink-0">
      <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#f8f9fa]">
        <Image src={profile.photoUrl} alt={profile.name} fill className="object-cover" unoptimized />
      </div>
      <p className="mt-4 text-[13px] text-[#3c4043] leading-relaxed">
        A detail-oriented CS student and full-stack developer who loves bridging software and hardware — building
        tech that solves real problems in how we live, work, and interact with technology.
      </p>
      <hr className="my-4 border-[#ebebeb]" />
      <ContactList items={contactDetails} />
    </aside>
  )
}
