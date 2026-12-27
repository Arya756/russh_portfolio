import { useState, useEffect } from 'react'
import { ReactLenis, useLenis } from 'lenis/react'
import LanyardBadge from './components/ui/lanyard-badge'
import DraftingCursor from './components/ui/drafting-cursor'
import SoftwareMarquee from './components/ui/software-marquee'
import InteractiveSelector from './components/ui/interactive-selector'

const PROJECTS = [
  {
    title: "Space design & competition",
    sub: "Godrej Finalist · Residential",
    art: "none",
    seed: 42,
    files: [
      {
        name: "Apartment No. 172 — Presentation",
        meta: "Residential Interior · 11 Slides",
        cover: "/projects/apartment-172/slide-1.jpg",
        image: "/projects/apartment-172/slide-1.jpg",
        pdfUrl: "/projects/apartment-172/presentation.pdf",
        pages: [
          "/projects/apartment-172/slide-1.jpg",
          "/projects/apartment-172/slide-2.jpg",
          "/projects/apartment-172/slide-3.jpg",
          "/projects/apartment-172/slide-4.jpg",
          "/projects/apartment-172/slide-5.jpg",
          "/projects/apartment-172/slide-6.jpg",
          "/projects/apartment-172/slide-7.jpg",
          "/projects/apartment-172/slide-8.jpg",
          "/projects/apartment-172/slide-9.jpg",
          "/projects/apartment-172/slide-10.jpg",
          "/projects/apartment-172/slide-11.jpg",
        ],
      },
      {
        name: "Helio Shield — Competition Deck",
        meta: "Godrej Design Lab · 7 Slides",
        cover: "/projects/helioshield/thumbnail.jpg",
        image: "/projects/helioshield/slide-1.jpg",
        pdfUrl: "/projects/helioshield/deck.pdf",
        pages: [
          "/projects/helioshield/slide-1.jpg",
          "/projects/helioshield/slide-2.jpg",
          "/projects/helioshield/slide-3.jpg",
          "/projects/helioshield/slide-4.jpg",
          "/projects/helioshield/slide-5.jpg",
          "/projects/helioshield/slide-6.jpg",
          "/projects/helioshield/slide-7.jpg",
        ],
      },
      {
        name: "System Overview",
        meta: "Façade Mechanism",
        cover: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Solar Simulation",
        meta: "Daylight Studies",
        cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  },
  {
    title: "Construction drawing",
    sub: "Studio 02 · Academic",
    art: "none",
    seed: 19,
    files: [
      {
        name: "Site Mapping",
        meta: "Circulation Flow",
        cover: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Zoning & Section",
        meta: "Scale 1:50",
        cover: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Physical Scale Model",
        meta: "Basswood & Acrylic",
        cover: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Studio Review.pdf",
        meta: "PDF · 5.2 MB",
        cover: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
        image: "/projects/spatial-intervention.jpg",
      },
    ],
  },
  {
    title: "Furniture design",
    sub: "Year 2 · Interior Arch",
    art: "none",
    seed: 7,
    files: [
      {
        name: "Heritage Envelope",
        meta: "Structural Retention",
        cover: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Interior Joinery",
        meta: "Custom Millwork",
        cover: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Atmospheric Lighting",
        meta: "Lux Calculations",
        cover: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Material Board.pdf",
        meta: "PDF · 6.1 MB",
        cover: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
        image: "/projects/adaptive-reuse.jpg",
      },
    ],
  },
  {
    title: "Services",
    sub: "Exhibition & Stall Design",
    art: "none",
    seed: 23,
    files: [
      {
        name: "Stall Spatial Plan",
        meta: "Visitor Flow",
        cover: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Visual Identity",
        meta: "Graphics & Signage",
        cover: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Fabrication Specs",
        meta: "Modular Framing",
        cover: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Exhibition Deck.pdf",
        meta: "PDF · 7.8 MB",
        cover: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
        image: "/projects/mio-emotion.jpg",
      },
    ],
  },
  {
    title: "Material exploration",
    sub: "Residential Concept · 2025",
    art: "none",
    seed: 88,
    files: [
      {
        name: "Microclimate Court",
        meta: "Passive Cooling",
        cover: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Custom Earthware",
        meta: "Artisan Elements",
        cover: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Native Flora Guide",
        meta: "Spec Sheet",
        cover: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Spatial Renders.pdf",
        meta: "PDF · 9.5 MB",
        cover: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
        image: "/projects/biophilic-sanctuary.jpg",
      },
    ],
  },
  {
    title: "Software exploration",
    sub: "Departmental Curation",
    art: "none",
    seed: 14,
    files: [
      {
        name: "Spatial Curation",
        meta: "Stage & Galleries",
        cover: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Wayfinding Grid",
        meta: "Signage & Print",
        cover: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Event Retrospective",
        meta: "Photography",
        cover: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Production Deck.pdf",
        meta: "PDF · 4.8 MB",
        cover: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
        image: "/projects/designx-pavilion.jpg",
      },
    ],
  },
]

const ABOUT_DOODLES = [
  // Left side (organic non-linear scatter)
  { src: "/doodles/trimmed/8yf.png", style: { top: "6%", left: "3%", width: "clamp(54px, 6.4vw, 96px)", transform: "rotate(-14deg)" } },
  { src: "/doodles/trimmed/hg.png", style: { top: "19%", left: "16%", width: "clamp(40px, 4.35vw, 66px)", transform: "rotate(19deg)" }, className: "hidden sm:block" },
  { src: "/doodles/trimmed/4ed.png", style: { top: "9%", left: "31%", width: "clamp(28px, 3.15vw, 45px)", transform: "rotate(-24deg)" }, className: "hidden md:block" },
  { src: "/doodles/trimmed/sd.png", style: { top: "37%", left: "8%", width: "clamp(48px, 5.4vw, 81px)", transform: "rotate(11deg)" } },
  { src: "/doodles/trimmed/5tf.png", style: { top: "29%", left: "26%", width: "clamp(48px, 5.4vw, 82px)", transform: "rotate(-17deg)" }, className: "hidden md:block" },
  { src: "/doodles/trimmed/juh.png", style: { top: "58%", left: "2%", width: "clamp(55px, 6.4vw, 94px)", transform: "rotate(7deg)" } },
  { src: "/doodles/trimmed/1qa.png", style: { top: "51%", left: "19%", width: "clamp(44px, 4.8vw, 72px)", transform: "rotate(23deg)" }, className: "hidden sm:block" },
  { src: "/doodles/trimmed/98yt.png", style: { top: "76%", left: "12%", width: "clamp(50px, 5.55vw, 84px)", transform: "rotate(-9deg)" } },
  // Right side (organic non-linear scatter)
  { src: "/doodles/trimmed/xc.png", style: { top: "7%", right: "14%", width: "clamp(54px, 6.3vw, 94px)", transform: "rotate(-12deg)" } },
  { src: "/doodles/trimmed/ff.png", style: { top: "15%", right: "3%", width: "clamp(45px, 5.1vw, 76px)", transform: "rotate(16deg)" } },
  { src: "/doodles/trimmed/utg.png", style: { top: "24%", right: "29%", width: "clamp(38px, 4.1vw, 63px)", transform: "rotate(-21deg)" }, className: "hidden md:block" },
  { src: "/doodles/trimmed/htf.png", style: { top: "39%", right: "11%", width: "clamp(42px, 4.65vw, 70px)", transform: "rotate(9deg)" }, className: "hidden sm:block" },
  { src: "/doodles/trimmed/hgr.png", style: { top: "49%", right: "2%", width: "clamp(48px, 5.4vw, 81px)", transform: "rotate(-6deg)" } },
  { src: "/doodles/trimmed/rf.png", style: { top: "59%", right: "24%", width: "clamp(45px, 4.95vw, 74px)", transform: "rotate(18deg)" }, className: "hidden sm:block" },
  { src: "/doodles/trimmed/hgvs.png", style: { top: "82%", right: "7%", width: "clamp(52px, 5.85vw, 88px)", transform: "rotate(-15deg)" } },
  { src: "/doodles/trimmed/bv.png", style: { top: "74%", right: "32%", width: "clamp(36px, 3.9vw, 58px)", transform: "rotate(24deg)" }, className: "hidden lg:block" },
]

const SECTION_IDS = ['home', 'about', 'cv', 'projects', 'contact']

const PROJECT_BG_COLORS = [
  '#C98262',
  '#A8B598',
  '#D8BC88',
  '#B7A9BC',
  '#C7A38A',
  '#9EAFB8',
]

function getSectionScrollTop(id) {
  const cleanId = id.replace('#', '').toLowerCase()
  const index = SECTION_IDS.indexOf(cleanId)
  if (index <= 0) return 0

  let top = 0
  for (let i = 0; i < index; i++) {
    const el = document.getElementById(SECTION_IDS[i])
    if (el) {
      top += el.offsetHeight
    }
  }
  return top
}

function SectionScrollEffects() {
  const updateEffects = () => {
    const windowHeight = window.innerHeight

    // Section opacity fades as next section slides up
    for (let i = 0; i < SECTION_IDS.length - 1; i++) {
      const currentEl = document.getElementById(SECTION_IDS[i])
      const nextEl = document.getElementById(SECTION_IDS[i + 1])
      if (!currentEl || !nextEl) continue

      const nextRect = nextEl.getBoundingClientRect()
      const rawProgress = nextRect.top / windowHeight
      const progress = Math.max(0, Math.min(1, rawProgress))

      currentEl.style.opacity = progress.toFixed(3)
      currentEl.style.pointerEvents = progress < 0.05 ? 'none' : 'auto'
    }

    // Horizontal sticky-tab reveal for the #projects runway
    const projectsEl = document.getElementById('projects')
    const progressEl = document.getElementById('projects-progress-bar')
    if (projectsEl) {
      const rect = projectsEl.getBoundingClientRect()
      const maxScroll = Math.max(1, projectsEl.offsetHeight - windowHeight)
      const progress = Math.max(0, Math.min(1, -rect.top / maxScroll))
      const stage = progress * (PROJECTS.length - 1)

      for (let i = 0; i < PROJECTS.length; i++) {
        const panel = document.getElementById(`project-panel-${i}`)
        if (!panel) continue

        if (i === 0) {
          panel.style.transform = 'translate3d(0, 0, 0)'
        } else {
          const enter = Math.max(0, Math.min(1, stage - (i - 1)))
          panel.style.transform = `translate3d(${((1 - enter) * 100).toFixed(3)}vw, 0, 0)`
        }

        if (i < PROJECTS.length - 1) {
          const cover = Math.max(0, Math.min(1, stage - i))
          panel.style.opacity = (1 - cover).toFixed(3)
          panel.style.pointerEvents = cover > 0.95 ? 'none' : 'auto'
        } else {
          panel.style.opacity = '1'
          panel.style.pointerEvents = stage >= PROJECTS.length - 2 ? 'auto' : 'none'
        }
      }

      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.max(0.04, progress).toFixed(4)})`
      }
    }
  }

  useLenis(updateEffects)

  useEffect(() => {
    updateEffects()
    window.addEventListener('scroll', updateEffects, { passive: true })
    window.addEventListener('resize', updateEffects)
    return () => {
      window.removeEventListener('scroll', updateEffects)
      window.removeEventListener('resize', updateEffects)
    }
  }, [])

  return null
}

function Navigation({ menuOpen, setMenuOpen }) {
  const lenis = useLenis()

  const handleNavClick = (id) => {
    setMenuOpen(false)
    const targetScroll = getSectionScrollTop(id)
    if (lenis) {
      lenis.scrollTo(targetScroll, { duration: 1.2 })
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' })
    }
  }

  return (
    <>
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          handleNavClick('about')
        }}
        className="sr-only focus:not-sr-only fixed left-0 top-0 z-[99] bg-g2 text-white px-4 py-2"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-end px-[clamp(1.25rem,5vw,5rem)] py-4 pointer-events-none transition-all">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="pointer-events-auto md:hidden w-10 h-10 relative"
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <span className={`absolute left-2 right-2 h-[1.5px] bg-ink transition-all ${menuOpen ? 'top-1/2 rotate-45' : 'top-[1.05rem]'}`}></span>
          <span className={`absolute left-2 right-2 h-[1.5px] bg-ink transition-all ${menuOpen ? 'top-1/2 -rotate-45' : 'top-[1.55rem]'}`}></span>
        </button>
        <nav
          className={`fixed inset-0 bg-ivory grid place-items-center transition-all z-[-1] md:static md:bg-ivory/60 md:backdrop-blur-md md:px-6 md:py-2 md:rounded-full md:border md:border-black/5 md:shadow-xs md:grid-none md:place-items-start md:z-auto ${menuOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible md:opacity-100 md:visible md:pointer-events-auto'
            }`}
        >
          <ul className="list-none flex flex-col md:flex-row gap-6 md:gap-10 text-center">
            {['Home', 'About', 'CV', 'Projects', 'Contact'].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(l.toLowerCase())
                  }}
                  className="no-underline text-[0.95rem] tracking-widest hover:text-black transition-all md:text-base font-medium cursor-pointer"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}

function FilePreviewModal({ file, onClose }) {
  const lenis = useLenis()

  useEffect(() => {
    if (!file) return
    if (lenis) lenis.stop()
    const origOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      if (lenis) lenis.start()
      document.body.style.overflow = origOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [file, lenis, onClose])

  if (!file) return null

  return (
    <div
      className="file-preview-fullscreen"
      data-lenis-prevent="true"
      data-lenis-prevent-wheel="true"
      data-lenis-prevent-touch="true"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={file.name}
    >
      <div className="file-preview-hblur" aria-hidden="true" />

      {/* Only the cut button in the top right */}
      <button
        onClick={onClose}
        className="fixed top-5 right-5 z-50 w-11 h-11 rounded-full grid place-items-center bg-black/60 hover:bg-black/90 text-white/90 hover:text-white border border-white/20 transition-all cursor-pointer text-base shadow-2xl backdrop-blur-md"
        aria-label="Close preview"
      >
        ✕
      </button>

      {/* Main Fullscreen Scroll Stage */}
      <div
        className="file-preview-stage"
        data-lenis-prevent="true"
        data-lenis-prevent-wheel="true"
        data-lenis-prevent-touch="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose()
        }}
      >
        <div
          className="file-preview-scroll-wrapper"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          {file.pages && file.pages.length > 0 ? (
            <div className="flex flex-col items-center gap-8 w-full max-w-[1250px] my-6">
              {file.pages.map((pg, idx) => (
                <img
                  key={idx}
                  src={pg}
                  alt=""
                  className="file-preview-fullimage file-preview-fullimage--scroll"
                  loading={idx === 0 ? "eager" : "lazy"}
                />
              ))}
            </div>
          ) : file.image ? (
            <img
              src={file.image}
              alt=""
              className="file-preview-fullimage file-preview-fullimage--scroll my-6"
              loading="eager"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewFile, setPreviewFile] = useState(null)

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2, smoothWheel: true }}>
      <DraftingCursor />
      <SectionScrollEffects />
      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {previewFile && <FilePreviewModal file={previewFile} onClose={() => setPreviewFile(null)} />}
      <div className="min-h-screen">
        <main>
          <section id="home" className="sticky-section z-0 min-h-screen flex flex-col overflow-hidden" style={{ backgroundColor: '#F7F0E6', padding: 0 }}>
            <div className="flex-1" />
            <div className="flex justify-end px-[clamp(2.5rem,8vw,8rem)] pb-4">
              <div className="text-right">
                <span className="block font-sans text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[0.25em] uppercase text-black">Ruchita Rani</span>
                <h1 className="text-[clamp(2.8rem,8vw,8rem)] leading-[0.88] tracking-tight text-[#E4826A]" style={{ fontFamily: "'Duality', sans-serif" }}>
                  PORTFOLIO
                </h1>
              </div>
            </div>
            <div className="px-[clamp(2.5rem,8vw,8rem)]">
              <img src="/hero.jpg" alt="Architectural section drawing" className="w-full block" style={{ mixBlendMode: 'multiply' }} loading="eager" />
            </div>
            <div className="px-[clamp(2.5rem,8vw,8rem)] py-6">
              <span className="font-sans text-[clamp(1.22rem,1.875vw,1.5rem)] font-semibold tracking-[0.18em] uppercase text-[#E4826A]">Selected Work 2024–2026</span>
            </div>
          </section>

          <section id="about" className="sticky-section z-10 relative overflow-hidden text-ink rounded-t-2xl md:rounded-t-[2.5rem] shadow-[0_-12px_40px_rgba(0,0,0,0.18)] border-t border-black/5 min-h-screen" style={{ backgroundColor: '#B6C4A3', padding: 0 }}>
            <div className="absolute inset-0 pointer-events-none select-none z-0" aria-hidden="true">
              {ABOUT_DOODLES.map((d, i) => (
                <div
                  key={d.src}
                  className={`absolute ${d.className || ''}`}
                  style={d.style}
                >
                  <img
                    src={d.src}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    className="w-full h-auto opacity-45 doodle-float"
                    style={{
                      animationDuration: `${3.2 + (i % 5) * 0.45}s`,
                      animationDelay: `${-(i * 0.55)}s`,
                    }}
                  />
                </div>
              ))}
            </div>
            <LanyardBadge
              className="z-10"
              height="100vh"
              title="Ruchita Rani"
              subtitle="Interior Architecture · B.Des 2026"
              name="Ruchita Rani"
              role="Space Planning & Visualization"
              strapText="turning ideas into spaces"
              strapLabel="RUCHITA RANI · DESIGN 2026"
              strapColor="#35302a"
              inkColor="#35302a"
              cardColor="#fbf7ee"
              cardWidth={240}
              front={
                <div className="relative h-full w-full flex flex-col items-center justify-between pt-8 pb-3 px-4 select-none" style={{ background: '#fbf7ee', color: '#35302a', borderRadius: '14.4px' }}>
                  <div className="text-center w-full mt-1">
                    <div style={{ fontFamily: "'Duality', sans-serif", fontWeight: 700, fontSize: '23px', lineHeight: 1.05, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                      Ruchita Rani
                    </div>
                    <div style={{ fontSize: '7.2px', marginTop: '5px', letterSpacing: '0.14em', textTransform: 'uppercase', opacity: 0.85, fontWeight: 600 }}>
                      Interior Architecture • B.Des 2026
                    </div>
                  </div>
                  <div className="flex-1 w-full flex items-end justify-center pt-2">
                    <div className="pingu-illustration relative h-full max-w-full aspect-[629/799]">
                      <img
                        src="/MyDoodle-trimmed.png"
                        alt="Ruchita Rani illustration"
                        draggable={false}
                        className="h-full w-full object-contain pointer-events-none"
                      />
                      {/* Hover zone over Pingu */}
                      <div
                        className="pingu-hitbox absolute z-20 cursor-pointer"
                        style={{ left: '41%', top: '41%', width: '30%', height: '26%' }}
                      >
                        <div className="pingu-note pointer-events-none">
                          <span className="pingu-note-text">
                            Hi, I am Pingu!
                            <br />
                            Have a nice day
                          </span>
                        </div>
                        <svg
                          className="pingu-arrow pointer-events-none"
                          viewBox="0 0 116 38"
                          width="116"
                          height="38"
                          fill="none"
                        >
                          <path
                            d="M112 8 C76 5, 38 14, 5 30"
                            stroke="#35302a"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M13 30 L4 31 L7 22"
                            stroke="#35302a"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              }
              back={
                <div className="h-full w-full" style={{ background: '#fbf7ee', borderRadius: '14.4px' }} />
              }
            />
          </section>

          <section
            id="cv"
            className="sticky-section z-20 min-h-screen flex flex-col justify-between rounded-t-2xl md:rounded-t-[2.5rem] shadow-[0_-12px_40px_rgba(0,0,0,0.18)] border-t border-black/5"
            style={{ backgroundColor: '#E2B549', padding: 'clamp(4.25rem, 5vw, 4.75rem) clamp(1.75rem, 5vw, 4.5rem) clamp(1.5rem, 2.5vw, 2rem)' }}
          >
            <div className="w-full max-w-[1320px] mx-auto flex-1 flex flex-col justify-between font-mono text-[#23201b]">
              {/* Top Rule + Hero Header Row */}
              <div className="cv-print-header border-t border-b border-[#23201b]/30 py-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="cv-col-6 md:col-span-6 flex items-center gap-4">
                  <h2
                    className="text-[clamp(2.8rem,5.2vw,4.5rem)] leading-[0.88] tracking-[-0.03em] text-[#283B2A] m-0"
                    style={{ fontFamily: "'Duality', 'Jost', sans-serif" }}
                  >
                    Ruchita
                    <br />
                    Rani
                  </h2>
                </div>

                <div className="cv-col-6 md:col-span-6 space-y-2.5">
                  <p className="font-sans font-medium text-[clamp(1rem,1.45vw,1.25rem)] leading-[1.3] text-[#283B2A] m-0 max-w-none">
                    I&apos;m an Interior Architecture student designing thoughtful spaces people can use and feel.
                  </p>
                  <p className="text-[11.5px] leading-[1.5] text-[#23201b]/80 m-0 max-w-none">
                    Pursuing B.Des in Interior Architecture at Rishihood University (2025–2028), blending spatial planning, 2D/3D drafting, visualization, and hands-on event leadership. Always open to collaborating —{' '}
                    <a
                      href="https://www.linkedin.com/in/ruchita-rani-52a127311/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B93B2B] font-semibold underline decoration-[#B93B2B]/50 underline-offset-2"
                    >
                      let&apos;s connect!
                    </a>
                  </p>
                </div>
              </div>

              {/* Middle Row: Skills & Software Pill Tags */}
              <div className="cv-print-pills border-b border-[#23201b]/30 py-4 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="cv-col-7 md:col-span-7">
                  <h3 className="font-mono text-[12px] font-semibold text-[#283B2A] tracking-wide m-0" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', marginBottom: '0.6rem' }}>
                    Skills (Design, Spatial &amp; Technical)
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Spatial planning',
                      'Concept development',
                      'Space optimisation',
                      'Material and finish selection',
                      'Mood board development',
                      'Lighting concepts',
                      '2D drafting',
                      'Architectural representation',
                      '3D modelling',
                      '3D visualisation',
                      'Physical model making',
                      'Technical drawing',
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="inline-block px-2.5 py-1 text-[11px] leading-none rounded-[5px] border border-[#23201b]/40 bg-[#fbf7ee]/45 text-[#23201b] font-medium hover:bg-[#283B2A] hover:text-[#fbf7ee] hover:border-[#283B2A] transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="cv-col-5 md:col-span-5 min-w-0">
                  <h3 className="font-mono text-[12px] font-semibold text-[#283B2A] tracking-wide m-0" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', marginBottom: '0.45rem' }}>
                    Software &amp; Digital Tools
                  </h3>
                  <SoftwareMarquee />
                </div>
              </div>

              {/* Main Body Row: Experience | Education & Achievement */}
              <div className="cv-print-body py-5 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
                {/* Experience & Leadership */}
                <div className="cv-col-7 lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-mono text-[12px] font-semibold text-[#283B2A] tracking-wide m-0" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', marginBottom: '0.75rem' }}>
                      Experience &amp; Leadership
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 items-start">
                      {[
                        [
                          {
                            role: 'Associate Coordinator Intern',
                            org: 'Sargaalaya International Arts & Crafts Festival | 1 Month',
                            bullets: [
                              'Managed participant registrations, stall allocation and accommodation arrangements.',
                              'Coordinated with artisans and supported guest management, including international visitors.',
                              'Assisted with day-to-day event operations in a fast-paced environment.',
                              'Monitored sales and helped resolve on-site operational issues.',
                            ],
                          },
                          {
                            role: 'Head – Hospitality & Social Media Team | Point of Contact',
                            org: 'DesignX | Departmental Fest',
                            bullets: [
                              'Led hospitality and social media activities for the departmental event.',
                              'Coordinated with multiple teams to ensure smooth event operations.',
                            ],
                          },
                        ],
                        [
                          {
                            role: 'Design Team Member & Stall Exhibitor',
                            org: 'Mio Emotion Fest',
                            bullets: [
                              "Contributed to the event's visual identity and stall setup.",
                              'Developed and managed a stall, overseeing its concept and execution.',
                            ],
                          },
                          {
                            role: 'Placement Coordinator',
                            org: 'Rishihood University',
                            bullets: [
                              'Acted as a liaison between students and the placement team.',
                              'Assisted in coordinating internship opportunities and facilitating communication.',
                            ],
                          },
                        ],
                      ].map((col, colIdx) => (
                        <div key={colIdx} className="flex flex-col space-y-5">
                          {col.map((item) => (
                            <div key={item.role} className="flex flex-col">
                              <strong className="block font-sans text-[12.5px] font-semibold leading-snug text-[#23201b]">
                                {item.role}
                              </strong>
                              <span className="block text-[10.5px] leading-snug text-[#23201b]/70 mt-0.5 mb-1.5">
                                {item.org}
                              </span>
                              <ul className="list-disc pl-4 m-0 space-y-0.5 text-[11px] leading-[1.4] text-[#23201b]/90 font-sans">
                                {item.bullets.map((b) => (
                                  <li key={b}>{b}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="cv-download-link mt-6 mb-4 flex justify-start">
                    <a
                      href="/cv.pdf"
                      download="Ruchita-Rani-CV.pdf"
                      className="text-[12px] font-mono text-[#B93B2B] font-semibold hover:underline underline-offset-2"
                    >
                      Download CV (PDF) ↗
                    </a>
                  </div>
                </div>

                {/* Education & Achievement */}
                <div className="cv-col-5 lg:col-span-5 space-y-6">
                  <div>
                    <h3 className="font-mono text-[12px] font-semibold text-[#283B2A] tracking-wide m-0" style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', marginBottom: '0.75rem' }}>
                      Education
                    </h3>
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-12 gap-x-3">
                        <span className="col-span-4 text-[10.5px] leading-snug text-[#23201b]/70 pt-0.5">
                          2025–2028
                          <br />
                          Pursuing
                        </span>
                        <div className="col-span-8">
                          <strong className="block font-sans text-[12.5px] font-semibold text-[#23201b]">Rishihood University</strong>
                          <span className="block font-sans text-[11.5px] text-[#23201b]/85 leading-snug">
                            Bachelor of Design – Interior Architecture
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-12 gap-x-3">
                        <span className="col-span-4 text-[10.5px] leading-snug text-[#23201b]/70 pt-0.5">
                          Class XI–XII
                        </span>
                        <div className="col-span-8">
                          <strong className="block font-sans text-[12.5px] font-semibold text-[#23201b]">Sita Saran Memorial School</strong>
                          <span className="block font-sans text-[11.5px] text-[#23201b]/85 leading-snug">
                            Senior Secondary Education
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-12 gap-x-3">
                        <span className="col-span-4 text-[10.5px] leading-snug text-[#23201b]/70 pt-0.5">
                          Class I–X
                        </span>
                        <div className="col-span-8">
                          <strong className="block font-sans text-[12.5px] font-semibold text-[#23201b]">Kendriya Vidyalaya Harnaut</strong>
                          <span className="block font-sans text-[11.5px] text-[#23201b]/85 leading-snug">
                            Secondary Education
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Achievement */}
                  <div className="bg-g2 text-ivory p-4 md:p-5 rounded-lg">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-ivory/80 mb-1.5">
                      Achievement
                    </span>
                    <strong className="block font-serif text-[1.45rem] leading-[1.1] text-ivory mb-2">
                      6th rank nationally
                    </strong>
                    <p className="font-sans text-[11.5px] leading-[1.45] text-ivory/90 m-0 max-w-none">
                      Godrej Design Lab Campus Connect, national competition. Developed Helioshield, a smart façade system using modular panels and solar-responsive mechanisms, an innovative solution for urban heat and building performance.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Rule / Resume Footer Strip */}
              <div className="border-t border-[#23201b]/30 pt-3 flex items-center justify-between flex-wrap gap-3 text-[11px] text-[#23201b]/75">
                <span>Ruchita Rani</span>
                <span className="uppercase tracking-widest">Resume</span>
              </div>
            </div>
          </section>

          {/* Projects Horizontal Sticky-Tab Runway */}
          <div
            id="projects"
            className="relative z-30"
            style={{ height: `${PROJECTS.length * 100}vh` }}
          >
            <div
              className="sticky top-0 h-screen w-full overflow-hidden rounded-t-2xl md:rounded-t-[2.5rem] shadow-[0_-12px_40px_rgba(0,0,0,0.18)] border-t border-black/5"
              style={{ backgroundColor: '#C98262' }}
            >
              <div className="relative h-full w-full">
                {PROJECTS.map((p, i) => (
                  <section
                    key={p.title}
                    id={`project-panel-${i}`}
                    className={`absolute inset-0 w-full h-full flex flex-col justify-between will-change-[transform,opacity] ${
                      i > 0
                        ? 'rounded-l-2xl md:rounded-l-[2.5rem] shadow-[-12px_0_40px_rgba(0,0,0,0.18)] border-l border-black/10'
                        : ''
                    }`}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: PROJECT_BG_COLORS[i % PROJECT_BG_COLORS.length],
                      zIndex: 10 + i,
                      transform: i === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(100vw, 0, 0)',
                      padding: 'clamp(4rem, 5vw, 4.75rem) clamp(2rem, 6vw, 6rem) clamp(1.75rem, 3vw, 2.5rem)',
                    }}
                  >
                    <div className="flex justify-between items-end gap-8 flex-wrap">
                      <div>
                        <span className="font-mono text-xs tracking-[0.2em] uppercase text-ink/70 block mb-2">
                          Project {String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
                        </span>
                        <h2 className="text-[clamp(2rem,4.5vw,4.25rem)] leading-[0.98]">{p.title}</h2>
                        <p className="mt-2 text-ink/80 font-sans text-sm md:text-base">{p.sub}</p>
                      </div>
                      <p className="font-mono text-xs tracking-widest uppercase text-ink/80">Click to expand · Click active to open</p>
                    </div>

                    <div className="flex-1 flex items-center justify-center py-4">
                      <InteractiveSelector
                        items={p.files}
                        onSelect={(file) => {
                          setPreviewFile({ ...file, projectTitle: p.title })
                        }}
                      />
                    </div>

                    <div className="flex justify-between items-center font-mono text-[11px] uppercase tracking-widest text-ink/60 border-t border-black/10 pt-3">
                      <span>{p.title}</span>
                      <span>{i < PROJECTS.length - 1 ? 'Scroll for next project →' : 'Scroll to contact ↓'}</span>
                    </div>
                  </section>
                ))}
              </div>

              {/* Subtle bottom horizontal scroll progress bar */}
              <div className="absolute bottom-0 inset-x-0 h-[3px] bg-black/10 pointer-events-none z-30">
                <div
                  id="projects-progress-bar"
                  className="h-full bg-[#35302a]/70 origin-left"
                  style={{ transform: 'scaleX(0.04)' }}
                />
              </div>
            </div>
          </div>

          <section id="contact" className="sticky-section z-40 min-h-screen flex flex-col justify-between rounded-t-2xl md:rounded-t-[2.5rem] shadow-[0_-12px_40px_rgba(0,0,0,0.22)] border-t border-white/10 text-ivory" style={{ backgroundColor: '#9E6B50' }}>
            <h2 className="text-[clamp(2rem,5vw,5rem)] text-ivory">Have an idea? Let's create something meaningful.</h2>
            <div className="mt-8 flex flex-col gap-4">
              <a href="mailto:ruchitarani99@gmail.com" className="border-b border-ivory/30 pb-2 flex justify-between max-w-md"><small className="text-ivory/70">Email</small><span>ruchitarani99@gmail.com</span></a>
              <a href="tel:+918****3293" className="border-b border-ivory/30 pb-2 flex justify-between max-w-md"><small className="text-ivory/70">Phone</small><span>+91 8789473293</span></a>
              <a href="https://www.behance.net/ruchitarani" target="_blank" rel="noopener" className="border-b border-ivory/30 pb-2 flex justify-between max-w-md"><small className="text-ivory/70">Behance</small><span>behance.net/ruchitarani</span></a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener" className="border-b border-ivory/30 pb-2 flex justify-between max-w-md"><small className="text-ivory/70">LinkedIn</small><span>Add your profile link</span></a>
            </div>
            <footer className="mt-16 flex justify-between text-sm text-ivory/70">
              <span>Ruchita Rani</span>
              <span>© 2026 Ruchita Rani. All rights reserved.</span>
            </footer>
          </section>
        </main>

        <style>{` 
          .btn-solid { display:inline-block; font:400 .95rem "Jost",system-ui,sans-serif; letter-spacing:.04em; text-decoration:none; padding:.95rem 1.8rem; border:1px solid #576c31; background:#576c31; color:#fbf7ee; cursor:pointer; transition:background .3s; }
          .btn-solid:hover { background:#35302a; border-color:#35302a; }
          .btn-outline { display:inline-block; font:400 .95rem "Jost",system-ui,sans-serif; letter-spacing:.04em; text-decoration:none; padding:.95rem 1.8rem; border:1px solid #576c31; background:none; color:#576c31; cursor:pointer; transition:background .3s,color .3s; }
          .btn-outline:hover { background:#678539; color:#fbf7ee; border-color:#678539; }

          /* Full Screen Lightbox Modal */
          .file-preview-fullscreen {
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100vh;
            z-index: 99999;
            background: rgba(10, 7, 16, 0.94);
            backdrop-filter: blur(28px) saturate(1.4);
            -webkit-backdrop-filter: blur(28px) saturate(1.4);
            display: flex;
            flex-direction: column;
            animation: preview-backdrop-fade 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
            overflow: hidden;
            isolation: isolate;
          }

          @keyframes preview-backdrop-fade {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          /* Horizontal motion blur streak across the page */
          .file-preview-hblur {
            position: absolute;
            inset-x: -15vw;
            top: 50%;
            transform: translateY(-50%);
            height: 70vh;
            background: linear-gradient(
              90deg,
              transparent 0%,
              rgba(180, 156, 219, 0.05) 15%,
              rgba(180, 156, 219, 0.22) 50%,
              rgba(180, 156, 219, 0.05) 85%,
              transparent 100%
            );
            filter: blur(48px);
            pointer-events: none;
            animation: hblur-expand 0.45s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          @keyframes hblur-expand {
            0% {
              transform: translateY(-50%) scaleX(0.08);
              opacity: 0;
            }
            100% {
              transform: translateY(-50%) scaleX(1);
              opacity: 1;
            }
          }

          .file-preview-stage {
            position: absolute;
            inset: 0;
            overflow-y: auto !important;
            overflow-x: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 50px clamp(1rem, 3vw, 2.5rem) 40px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            z-index: 10;
          }

          /* Elegant subtle custom scrollbar for the modal */
          .file-preview-stage::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          .file-preview-stage::-webkit-scrollbar-track {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 4px;
          }
          .file-preview-stage::-webkit-scrollbar-thumb {
            background: rgba(180, 156, 219, 0.35);
            border-radius: 4px;
          }
          .file-preview-stage::-webkit-scrollbar-thumb:hover {
            background: rgba(180, 156, 219, 0.6);
          }

          .file-preview-scroll-wrapper {
            margin: auto 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            width: 100%;
            min-height: min-content;
          }

          .file-preview-fullimage {
            display: block;
            border-radius: 8px;
            box-shadow: 0 25px 70px -15px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08);
            animation: file-reveal-center 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
            transition: max-width 0.25s ease, max-height 0.25s ease;
          }

          @keyframes file-reveal-center {
            0% {
              opacity: 0;
              transform: scale(0.92);
              filter: blur(12px);
            }
            100% {
              opacity: 1;
              transform: scale(1);
              filter: blur(0px);
            }
          }

          /* Pure distraction-free full readable scroll */
          .file-preview-fullimage--scroll {
            max-width: min(94vw, 1200px);
            width: 100%;
            height: auto;
            margin: 0.5rem auto 2rem;
          }

          /* Pingu handwritten sideways hover note + arrow */
          .pingu-note {
            position: absolute;
            left: 248%;
            top: -22%;
            width: max-content;
            font-family: 'Caveat', 'Segoe Script', 'Bradley Hand', cursive;
            font-size: 17px;
            font-weight: 600;
            line-height: 0.96;
            color: #35302a;
            white-space: nowrap;
            opacity: 0;
            transform: rotate(-6deg) translate(-6px, 4px) scale(0.92);
            transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 40;
          }
          .pingu-note-text {
            display: block;
            text-align: center;
          }
          .pingu-arrow {
            position: absolute;
            left: 58%;
            top: -8%;
            overflow: visible;
            opacity: 0;
            transform: translate(-4px, 2px) scale(0.92);
            transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 40;
          }
          .pingu-hitbox:hover .pingu-note {
            opacity: 1;
            transform: rotate(-6deg) translate(0, 0) scale(1);
          }
          .pingu-hitbox:hover .pingu-arrow {
            opacity: 1;
            transform: translate(0, 0) scale(1);
          }

          /* Gentle in-place motion for About me doodles */
          .doodle-float {
            animation: doodle-float 3.8s ease-in-out infinite alternate;
            will-change: transform;
          }
          @keyframes doodle-float {
            0% {
              transform: translate3d(0, -3px, 0) rotate(-2.2deg);
            }
            50% {
              transform: translate3d(2px, 1px, 0) rotate(1.2deg);
            }
            100% {
              transform: translate3d(-1px, 3px, 0) rotate(2.4deg);
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .doodle-float {
              animation: none;
            }
          }

          @media print {
            @page {
              size: A4 landscape;
              margin: 0;
            }
            html, body {
              width: 100% !important;
              background: #E2B549 !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            header,
            .mouse-svg-cursor,
            #home,
            #about,
            #projects,
            #contact,
            .cv-download-link {
              display: none !important;
            }
            #cv {
              position: static !important;
              opacity: 1 !important;
              width: 100% !important;
              height: 100vh !important;
              min-height: 100vh !important;
              border-radius: 0 !important;
              box-shadow: none !important;
              border: none !important;
              padding: 1.5rem 2.25rem !important;
              overflow: hidden !important;
            }
            .cv-print-header,
            .cv-print-pills,
            .cv-print-body {
              display: grid !important;
              grid-template-columns: repeat(12, minmax(0, 1fr)) !important;
            }
            .cv-col-5 {
              grid-column: span 5 / span 5 !important;
            }
            .cv-col-6 {
              grid-column: span 6 / span 6 !important;
            }
            .cv-col-7 {
              grid-column: span 7 / span 7 !important;
            }
            .software-marquee-wrap {
              mask-image: none !important;
              -webkit-mask-image: none !important;
              overflow: visible !important;
            }
            .software-marquee-track {
              transform: none !important;
              width: 100% !important;
              flex-wrap: wrap !important;
              justify-content: flex-start !important;
              gap: 0.45rem 0.85rem !important;
            }
            .software-marquee-item {
              padding: 2px 3px !important;
            }
            .software-marquee-item img {
              height: 1.65rem !important;
            }
            .software-marquee-item span {
              font-size: 9px !important;
            }
            .software-marquee-item:nth-child(n + 10) {
              display: none !important;
            }
          }
        `}</style>
      </div>
    </ReactLenis>
  )
}
