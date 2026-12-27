import { useState, useEffect } from 'react'

const SHEET_ICONS = [
  // Floor plan / blueprint
  <svg key="plan" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 12h9v9M12 3v5h9" />
  </svg>,
  // Compass / drafting
  <svg key="draft" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v3M5 20l7-14 7 14M7.5 15h9" />
  </svg>,
  // 3D cube / model
  <svg key="cube" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2l8 4.5v11L12 22l-8-4.5v-11L12 2z" />
    <path d="M12 22V12M20 6.5L12 12 4 6.5" />
  </svg>,
  // Layers / deck
  <svg key="layers" viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2L2 7l10 5 10-5-10-5z" />
    <path d="M2 12l10 5 10-5M2 17l10 5 10-5" />
  </svg>,
]

const FALLBACK_GRADIENTS = [
  'linear-gradient(135deg, #35302a 0%, #52463a 100%)',
  'linear-gradient(135deg, #2d382c 0%, #4b5d3f 100%)',
  'linear-gradient(135deg, #4b2e24 0%, #7a4b3a 100%)',
  'linear-gradient(135deg, #26222e 0%, #463a5c 100%)',
]

export default function InteractiveSelector({ items = [], onSelect }) {
  // Default active to the last item if it has an image (usually the main deck), else 0
  const initialIndex = Math.max(
    0,
    items.findIndex((it) => Boolean(it.image))
  )
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [animatedOptions, setAnimatedOptions] = useState([])

  useEffect(() => {
    const timers = items.map((_, i) =>
      setTimeout(() => {
        setAnimatedOptions((prev) => (prev.includes(i) ? prev : [...prev, i]))
      }, 120 * i)
    )
    return () => timers.forEach((t) => clearTimeout(t))
  }, [items.length])

  const handleOptionClick = (index, item) => {
    if (index !== activeIndex) {
      setActiveIndex(index)
    } else if (onSelect) {
      onSelect(item, index)
    }
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto">
      <div className="flex w-full h-[46vh] min-h-[360px] sm:h-[52vh] md:h-[58vh] max-h-[600px] items-stretch overflow-hidden rounded-2xl border-2 border-[#35302a]/35 shadow-[0_22px_60px_-15px_rgba(53,48,42,0.42)] bg-[#35302a]">
        {items.map((item, index) => {
          const isActive = activeIndex === index
          const isVisible = animatedOptions.includes(index)
          const bgImage = item.cover || item.image

          return (
            <div
              key={item.name}
              role="button"
              tabIndex={0}
              onClick={() => handleOptionClick(index, item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  handleOptionClick(index, item)
                }
              }}
              className="relative flex flex-col justify-end overflow-hidden transition-all duration-700 ease-in-out cursor-pointer focus-visible:outline-none"
              style={{
                backgroundImage: bgImage
                  ? `url('${bgImage}')`
                  : FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length],
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backfaceVisibility: 'hidden',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-40px)',
                minWidth: '64px',
                borderRight:
                  index < items.length - 1
                    ? `1.5px solid ${isActive ? 'rgba(251, 247, 238, 0.6)' : 'rgba(253, 137, 43, 0.4)'}`
                    : 'none',
                flex: isActive ? '7 1 0%' : '1 1 0%',
                zIndex: isActive ? 10 : 1,
                willChange: 'flex-grow, opacity, transform',
              }}
            >
              {/* Subtle architectural grid overlay when no image */}
              {!bgImage && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(251,247,238,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(251,247,238,0.25) 1px, transparent 1px)',
                    backgroundSize: '28px 28px',
                  }}
                />
              )}

              {/* Bottom gradient vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 pointer-events-none transition-all duration-700 ease-in-out"
                style={{
                  height: isActive ? '150px' : '90px',
                  background: isActive
                    ? 'linear-gradient(180deg, rgba(24,20,16,0) 0%, rgba(24,20,16,0.82) 100%)'
                    : 'linear-gradient(180deg, rgba(24,20,16,0) 0%, rgba(24,20,16,0.65) 100%)',
                }}
              />

              {/* Top-right Open Sheet badge on active card */}
              {isActive && (
                <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FD892B] text-[#35302a] font-mono text-[10.5px] font-semibold uppercase tracking-wider shadow-md">
                    Click to open ↗
                  </span>
                </div>
              )}

              {/* Label with icon and info */}
              <div className="relative z-10 flex items-center justify-start px-4 pb-5 gap-3.5 w-full pointer-events-none">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 border-2"
                  style={{
                    backgroundColor: isActive ? '#FD892B' : 'rgba(32, 28, 24, 0.85)',
                    borderColor: isActive ? '#fbf7ee' : 'rgba(255, 238, 155, 0.45)',
                    color: isActive ? '#35302a' : '#ffee9b',
                  }}
                >
                  {SHEET_ICONS[index % SHEET_ICONS.length]}
                </div>
                <div
                  className="min-w-0 text-[#fbf7ee] transition-all duration-500 ease-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? 'translateX(0)' : 'translateX(20px)',
                  }}
                >
                  <div className="font-sans font-semibold text-lg sm:text-xl leading-tight truncate">
                    {item.name}
                  </div>
                  {item.meta && (
                    <div className="font-mono text-xs text-[#ffee9b]/90 mt-0.5 truncate">
                      {item.meta}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
