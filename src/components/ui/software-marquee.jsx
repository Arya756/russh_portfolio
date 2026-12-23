import { useEffect, useRef } from 'react'

const SOFTWARE_ITEMS = [
  { name: 'AutoCAD', icon: '/icons/software/autocad.png' },
  { name: 'Rhino', icon: '/icons/software/rhino.png' },
  { name: 'Twinmotion', icon: '/icons/software/twinmotion.png' },
  { name: 'Canva', icon: '/icons/software/canva.png' },
  { name: 'Adobe Illustrator', icon: '/icons/software/adobe-illustrator.png' },
  { name: 'Figma', icon: '/icons/software/figma.png' },
  { name: 'Unreal Engine', icon: '/icons/software/unreal-engine.png' },
  { name: 'Autodesk Maya', icon: '/icons/software/autodesk-maya.png' },
  { name: 'ZBrush', icon: '/icons/software/zbrush.png' },
]

const BASE_SPEED = -34 // px/sec (smooth right-to-left cruise)

export default function SoftwareMarquee() {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const offsetRef = useRef(0)
  const velRef = useRef(BASE_SPEED)
  const draggingRef = useRef(false)
  const lastXRef = useRef(0)
  const lastTimeRef = useRef(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const targetBaseSpeed = prefersReduced ? 0 : BASE_SPEED
    velRef.current = targetBaseSpeed

    let rafId = null
    let prevTs = performance.now()

    const wrapOffset = (val, halfW) => {
      if (!halfW) return 0
      let next = val % halfW
      if (next > 0) next -= halfW
      return next
    }

    const tick = (ts) => {
      const dt = Math.min(0.05, (ts - prevTs) / 1000)
      prevTs = ts

      const halfW = track.scrollWidth / 2

      if (!draggingRef.current) {
        // Smoothly ease current velocity back toward the base right-to-left speed
        const ease = 1 - Math.exp(-dt * 2.8)
        velRef.current += (targetBaseSpeed - velRef.current) * ease
        offsetRef.current = wrapOffset(offsetRef.current + velRef.current * dt, halfW)
      }

      track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  const onPointerDown = (e) => {
    const wrap = wrapRef.current
    if (!wrap) return
    draggingRef.current = true
    lastXRef.current = e.clientX
    lastTimeRef.current = performance.now()
    velRef.current = 0
    wrap.dataset.dragging = 'true'
    try {
      wrap.setPointerCapture(e.pointerId)
    } catch {
      // ignore if capture is unavailable
    }
  }

  const onPointerMove = (e) => {
    if (!draggingRef.current) return
    const track = trackRef.current
    if (!track) return

    const now = performance.now()
    const dx = e.clientX - lastXRef.current
    const dt = Math.max(0.008, (now - lastTimeRef.current) / 1000)

    const halfW = track.scrollWidth / 2
    let next = offsetRef.current + dx
    if (halfW > 0) {
      next %= halfW
      if (next > 0) next -= halfW
    }
    offsetRef.current = next

    // Clamp fling velocity so it feels responsive without flying off violently
    const instVel = dx / dt
    velRef.current = Math.max(-900, Math.min(900, instVel))

    lastXRef.current = e.clientX
    lastTimeRef.current = now
  }

  const onPointerUp = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    const wrap = wrapRef.current
    if (wrap) {
      wrap.dataset.dragging = 'false'
      try {
        wrap.releasePointerCapture(e.pointerId)
      } catch {
        // ignore if already released
      }
    }
  }

  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      velRef.current = Math.max(-700, Math.min(700, -e.deltaX * 6))
    }
  }

  const track = [...SOFTWARE_ITEMS, ...SOFTWARE_ITEMS]

  return (
    <div
      ref={wrapRef}
      className="software-marquee-wrap"
      aria-label="Software and Digital Tools — drag to scroll"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
    >
      <div ref={trackRef} className="software-marquee-track">
        {track.map((item, idx) => (
          <div key={`${item.name}-${idx}`} className="software-marquee-item">
            <div className="h-10 flex items-center justify-center">
              <img
                src={item.icon}
                alt={item.name}
                draggable={false}
                className="h-9 w-auto max-w-[84px] object-contain pointer-events-none"
              />
            </div>
            <span className="text-[11px] font-medium text-[#23201b] whitespace-nowrap pointer-events-none">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        .software-marquee-wrap {
          position: relative;
          width: 100%;
          overflow: hidden;
          padding: 6px 0;
          cursor: grab;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
          mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 14%, #000 86%, transparent 100%);
        }

        .software-marquee-wrap[data-dragging="true"] {
          cursor: grabbing;
        }

        .software-marquee-track {
          display: flex;
          align-items: center;
          gap: 1.35rem;
          width: max-content;
          will-change: transform;
        }

        .software-marquee-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          flex-shrink: 0;
          padding: 4px 6px;
          border-radius: 8px;
          transition: transform 0.2s ease;
        }

        .software-marquee-wrap[data-dragging="false"] .software-marquee-item:hover {
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  )
}
