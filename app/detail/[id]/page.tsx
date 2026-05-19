import type React from "react"
import Link from "next/link"
import { portfolioData } from "@/lib/portfolio-data"
import { GoogleLogo } from "@/components/google-logo"
import { notFound } from "next/navigation"

interface DetailPageProps {
  params: Promise<{ id: string }>
}

export default async function DetailPage({ params }: DetailPageProps) {
  const { id } = await params
  const item = portfolioData.find((p) => p.id === id)

  if (!item) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-[#f2f2f2] border-b border-[#ebebeb] px-4 py-4">
        <div className="flex items-center gap-8">
          <Link href="/">
            <GoogleLogo size="small" />
          </Link>
          <Link href={`/search?q=${item.category}`} className="text-[14px] text-[#1a0dab] hover:underline">
            ← Back to {item.category} results
          </Link>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-[800px] mx-auto py-8 px-4">
        {/* Breadcrumb */}
        <div className="text-[13px] text-[#006621] mb-2">{item.url}</div>

        {/* Title */}
        <h1 className="text-[28px] text-[#1a0dab] mb-4">{item.title}</h1>

        {/* Category Badge */}
        <div className="inline-block px-3 py-1 bg-[#f2f2f2] text-[12px] text-[#5f6368] border border-[#dadce0] mb-6 capitalize">
          {item.category}
        </div>

        {/* Description */}
        <div className="text-[16px] text-[#3c4043] leading-relaxed mb-8 border-l-4 border-[#4285f4] pl-4 py-2 bg-[#f8f9fa]">
          {item.description}
        </div>

        {/* Detailed Content based on category */}
        <DetailContent item={item} />

        {/* Related Items */}
        <RelatedItems currentId={id} category={item.category} />
      </main>

      {/* Footer */}
      <footer className="bg-[#f2f2f2] border-t border-[#e4e4e4] py-4 px-4 mt-8">
        <div className="text-center text-[13px] text-[#70757a]">
          <Link href="/" className="hover:underline text-[#1a0dab]">Atinder</Link>
          {" · "}
          <a href="mailto:atinderpal.sg@gmail.com" className="hover:underline">atinderpal.sg@gmail.com</a>
        </div>
      </footer>
    </div>
  )
}

function DetailContent({ item }: { item: (typeof portfolioData)[0] }) {
  const categoryContent: Record<string, React.ReactNode> = {
    about: (
      <div className="space-y-6">
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Overview</h2>
          <p className="text-[14px] text-[#3c4043] leading-relaxed">
            A CSE student at Chandigarh University (2024–2028) with a huge interest in technology,
            problem-solving, and AI innovation. I love working on projects that bridge software and hardware, focusing on
            automation, IoT, and system optimization. My goal is to build tech that doesn't just run — it solves real
            problems in how we live, work, and interact with technology.
          </p>
        </section>
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Tech Stack</h2>
          <div className="mb-3">
            <p className="text-[12px] text-[#5f6368] uppercase mb-2">Languages</p>
            <div className="flex flex-wrap gap-2">
              {["JavaScript", "TypeScript", "Python", "C/C++", "Java", "Kotlin", "HTML5", "CSS3"].map((tech) => (
                <span key={tech} className="px-3 py-1 bg-white border border-[#dadce0] text-[13px] text-[#3c4043]">
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="mb-3">
            <p className="text-[12px] text-[#5f6368] uppercase mb-2">Developer Tools</p>
            <div className="flex flex-wrap gap-2">
              {["VS Code", "Git", "Docker", "Arduino IDE", "Postman", "Firebase"].map((tool) => (
                <span key={tool} className="px-3 py-1 bg-white border border-[#dadce0] text-[13px] text-[#3c4043]">
                  {tool}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[12px] text-[#5f6368] uppercase mb-2">Areas of Interest</p>
            <div className="flex flex-wrap gap-2">
              {["Full Stack Dev", "IoT Devices", "Embedded Systems", "Robotics", "Machine Learning", "Mobile Dev", "API Development"].map((area) => (
                <span key={area} className="px-3 py-1 bg-[#e8f0fe] border border-[#c5d5f8] text-[13px] text-[#1a0dab]">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Education</h2>
          <div className="space-y-4">
            <div>
              <p className="text-[14px] font-medium text-black">B.E. Computer Science & Engineering</p>
              <p className="text-[13px] text-[#5f6368]">Chandigarh University · 2024–2028 · Mohali, Punjab</p>
              <p className="text-[13px] text-[#3c4043]">SGPA: 7.6 / 10 · Focus: Web Development & IoT</p>
            </div>
            <div>
              <p className="text-[14px] font-medium text-black">School - PCM + CS</p>
              <p className="text-[13px] text-[#5f6368]">Army Public School Bangalore · Apr 2020 – May 2024</p>
              <p className="text-[13px] text-[#3c4043]">Percentage: 79% </p>

            </div>
          </div>
        </section>
      </div>
    ),
    experience: (
      <div className="space-y-6">
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Role Details</h2>
          {item.id === "work-1" && (
            <div className="space-y-3">
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Role:</span> Full Stack Developer (Remote)
              </p>
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Stack:</span> JavaScript, TypeScript, React, MongoDB
              </p>
              <p className="text-[14px] text-[#3c4043] leading-relaxed">
                Building end-to-end web applications for clients, from architecture design to deployment. Working remotely
                with a focus on scalable, maintainable code.
              </p>
            </div>
          )}
          {item.id === "work-2" && (
            <div className="space-y-3">
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Role:</span> Campus Ambassador · Full-time · On-site
              </p>
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Period:</span> Aug 2025 – Present (10+ months)
              </p>
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Location:</span> Chandigarh, India
              </p>
              <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-1 mt-2">
                <li>Representing LinkedIn on campus and spreading awareness about programs and opportunities</li>
                <li>Engaging students by hosting events and awareness sessions</li>
              </ul>
            </div>
          )}
          {item.id === "work-3" && (
            <div className="space-y-3">
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Degree:</span> B.E. Computer Science & Engineering
              </p>
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">Duration:</span> Aug 2024 – Apr 2028
              </p>
              <p className="text-[14px] text-[#3c4043]">
                <span className="font-medium">SGPA:</span> 7.6 / 10
              </p>
              <p className="text-[14px] text-[#3c4043] leading-relaxed mt-2">
                Actively building projects that bridge software and hardware, with a focus on automation, system
                optimization, and embedded systems. Constantly improving programming skills and staying updated with
                industry trends.
              </p>
            </div>
          )}
        </section>
      </div>
    ),
    projects: (
      <div className="space-y-6">
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Project Overview</h2>
          <p className="text-[14px] text-[#3c4043] leading-relaxed">{item.description}</p>
        </section>

        {item.tags && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-white border border-[#dadce0] text-[13px] text-[#3c4043]">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Project-specific details */}
        {item.id === "proj-1" && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Key Features</h2>
            <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-2">
              <li>SUMO/TraCI-based adaptive traffic signal control — ran for 55,000+ steps across 2000 vehicles</li>
              <li>YOLOv8 vehicle density estimation from live YouTube streams via FFmpeg</li>
              <li>Low-cost IoT camera module on servo (under ₹700) for multi-angle traffic monitoring</li>
              <li>Pathway streaming pipelines for live dashboards: AQI, crowd density, noise, incident reports</li>
              <li>Groq-powered RAG chatbot with MongoDB vector store for city insights and analytics</li>
              <li>AI-driven emergency vehicle route optimization with React + WebSocket visualization</li>
            </ul>
          </section>
        )}
        {item.id === "proj-2" && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Key Features</h2>
            <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-2">
              <li>Real-time screen mirroring and bidirectional input handling via ADB</li>
              <li>Touch, gesture, and keyboard input mapping with reusable macro support</li>
              <li>Configurable hotkeys for automation workflows</li>
              <li>scrcpy integration for low-latency screen streaming</li>
              <li>Dual UI architecture: PyQt6 primary, tkinter fallback</li>
            </ul>
          </section>
        )}
        {item.id === "proj-3" && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Key Features</h2>
            <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-2">
              <li>Real-time feed filtering based on user-defined keywords</li>
              <li>MutationObserver for reliable filtering on infinite-scroll pages</li>
              <li>Popup settings UI with persistent preferences via Chrome Storage</li>
              <li>Session-level analytics and a debug mode to highlight filtered content</li>
            </ul>
          </section>
        )}
        {item.id === "proj-4" && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Key Features</h2>
            <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-2">
              <li>Save all open tabs as a named session with one click</li>
              <li>Drag-and-drop reordering of sessions</li>
              <li>Open individual tabs, delete sessions, or launch only selected ones</li>
              <li>Persistent storage via chrome.storage.local — survives browser restarts</li>
            </ul>
          </section>
        )}
        {item.id === "proj-5" && (
          <section>
            <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Key Features</h2>
            <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-2">
              <li>Detects grids, symmetry axes, loops, and complexity in hand-drawn Kolams</li>
              <li>DBSCAN clustering for dot grid detection</li>
              <li>Digital recreation of new Kolam patterns from analysis</li>
              <li>Full pipeline: image input → grid detection → symmetry analysis → pattern generation</li>
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Links</h2>
          <div className="flex gap-4 flex-wrap">
            {item.github && (
              <a href={item.github} target="_blank" rel="noopener noreferrer" className="text-[14px] text-[#1a0dab] hover:underline">
                GitHub Repo →
              </a>
            )}
          </div>
        </section>
      </div>
    ),
    writing: (
      <div className="space-y-6">
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Publication Details</h2>
          {item.id === "blog-1" && (
            <div className="space-y-4 text-[14px] text-[#3c4043] leading-relaxed">
              <p>
                Developed a CanSat-based system to model vertical atmospheric turbulence using onboard ICM-20948 IMU data.
                The system captures 9-axis inertial data during flight and applies frequency-domain analysis to characterize
                turbulence profiles.
              </p>
              <p>
                <span className="font-medium">Features extracted:</span> RMS, kurtosis, Power Spectral Density (PSD),
                spectral entropy, and turbulence intensity — enabling detailed atmospheric profiling at low altitudes.
              </p>
              <p className="text-[#5f6368]">Status: Currently under academic review for publication.</p>
            </div>
          )}
          {item.id === "blog-2" && (
            <div className="space-y-4 text-[14px] text-[#3c4043] leading-relaxed">
              <p>
                Investigated how OLED screen color influences smartphone heating under direct midday sunlight. The
                experiment compared black and white screen displays at controlled brightness levels to evaluate two
                competing thermal mechanisms: internal heat generation from active OLED pixels and external solar
                radiation absorption.
              </p>
              <p>
                Findings showed that black screens initially heated faster due to higher solar absorption, while white
                screens demonstrated greater long-term heat accumulation from sustained pixel power consumption. The
                study highlights how thermal behavior changes over time depending on exposure duration and environmental
                intensity.
              </p>
              <p>
                <a
                  href="https://medium.com/@sukhisthebest3/does-your-phones-screen-color-make-it-hotter-in-the-sun-atinderpal-singh-85958c3936be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1a0dab] hover:underline font-medium"
                >
                  Read on Medium →
                </a>
              </p>
            </div>
          )}
        </section>
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Topics Covered</h2>
          {item.id === "blog-1" && (
          <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-1">
            <li>CanSat design and onboard IMU data acquisition (ICM-20948)</li>
            <li>Frequency-domain feature extraction for turbulence modeling</li>
            <li>RMS, kurtosis, PSD, spectral entropy analysis</li>
            <li>Low-altitude atmospheric data characterization</li>
          </ul>
          )}
          {item.id === "blog-2" && (
          <ul className="list-disc ml-6 text-[14px] text-[#3c4043] space-y-1">
            <li>OLED display behavior and pixel-level power consumption</li>
            <li>Solar radiation absorption and thermal transfer</li>
            <li>Dark mode vs light mode thermal analysis</li>
            <li>Controlled outdoor smartphone temperature testing</li>
            <li>Interaction between internal heat generation and sunlight exposure</li>
          </ul>
          )}
        </section>
      </div>
    ),
    contact: (
      <div className="space-y-6">
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Get In Touch</h2>
          <p className="text-[14px] text-[#3c4043] leading-relaxed">
            I'm always excited to discuss new opportunities, innovative projects, or just chat about technology. Whether
            you're into IoT, full-stack dev, or embedded systems — let's connect!
          </p>
        </section>
        <section>
          <h2 className="text-[18px] font-medium text-black mb-3 border-b border-[#ebebeb] pb-2">Contact Methods</h2>
          <div className="space-y-3">
            <p className="text-[14px]">
              <span className="text-[#5f6368]">Email:</span>{" "}
              <a href="mailto:atinderpal.sg@gmail.com" className="text-[#1a0dab] hover:underline">
                atinderpal.sg@gmail.com
              </a>
            </p>
            <p className="text-[14px]">
              <span className="text-[#5f6368]">Phone:</span>{" "}
              <a href="tel:+917983069544" className="text-[#1a0dab] hover:underline">
                +91 7983069544
              </a>
            </p>
            <p className="text-[14px]">
              <span className="text-[#5f6368]">Portfolio:</span>{" "}
              <a href="https://atinder.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#1a0dab] hover:underline">
                atinder.vercel.app
              </a>
            </p>
            <p className="text-[14px]">
              <span className="text-[#5f6368]">GitHub:</span>{" "}
              <a href="https://github.com/frostic-burn" target="_blank" rel="noopener noreferrer" className="text-[#1a0dab] hover:underline">
                github.com/frostic-burn
              </a>
            </p>
            <p className="text-[14px]">
              <span className="text-[#5f6368]">LinkedIn:</span>{" "}
              <a href="https://linkedin.com/in/atinderpal-sing" target="_blank" rel="noopener noreferrer" className="text-[#1a0dab] hover:underline">
                linkedin.com/in/atinderpal-sing
              </a>
            </p>
            <p className="text-[14px]">
              <span className="text-[#5f6368]">Response Time:</span>{" "}
              <span className="text-[#3c4043]">Usually within 24–48 hours</span>
            </p>
          </div>
        </section>
      </div>
    ),
  }

  return categoryContent[item.category] || null
}

function RelatedItems({ currentId, category }: { currentId: string; category: string }) {
  const related = portfolioData.filter((item) => item.category === category && item.id !== currentId).slice(0, 3)

  if (related.length === 0) return null

  return (
    <section className="mt-10 pt-6 border-t border-[#ebebeb]">
      <h2 className="text-[16px] font-medium text-black mb-4">Related Results</h2>
      <div className="space-y-4">
        {related.map((item) => (
          <div key={item.id}>
            <cite className="text-[12px] text-[#006621] not-italic block">{item.url}</cite>
            <Link href={`/detail/${item.id}`} className="text-[14px] text-[#1a0dab] hover:underline">
              {item.title}
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
