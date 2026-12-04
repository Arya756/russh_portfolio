import { useEffect, useRef } from 'react'

export default function DraftingCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const el = cursorRef.current
    if (!el) return

    let rafId = null
    let mouseX = -100
    let mouseY = -100
    let isVisible = false
    let isHovering = false

    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      if (!isVisible) {
        isVisible = true
        el.style.opacity = '1'
      }

      const target = e.target
      const interactive = !!(
        target &&
        (target.closest('a, button, [role="button"], input, textarea, select, .gf-hit, .gf-sheet, .cursor-pointer') ||
          window.getComputedStyle(target).cursor === 'pointer')
      )

      if (interactive !== isHovering) {
        isHovering = interactive
        el.dataset.hover = interactive ? 'true' : 'false'
      }
    }

    const onMouseDown = () => {
      el.dataset.down = 'true'
    }

    const onMouseUp = () => {
      el.dataset.down = 'false'
    }

    const onMouseLeave = () => {
      isVisible = false
      el.style.opacity = '0'
    }

    const onMouseEnter = () => {
      isVisible = true
      el.style.opacity = '1'
    }

    const render = () => {
      el.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      rafId = requestAnimationFrame(render)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown, { passive: true })
    window.addEventListener('mouseup', onMouseUp, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    rafId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="mouse-img-cursor" aria-hidden="true">
        <img
          src="/mouse-cursor.png"
          alt=""
          draggable={false}
          className="mouse-img"
        />
      </div>

      <style>{`
        @media (hover: hover) and (pointer: fine) {
          *, *::before, *::after {
            cursor: none !important;
          }
        }

        @media (hover: none), (pointer: coarse) {
          .mouse-img-cursor {
            display: none !important;
          }
        }

        .mouse-img-cursor {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999999;
          pointer-events: none;
          user-select: none;
          opacity: 0;
          transition: opacity 0.15s ease;
          will-change: transform;
        }

        .mouse-img {
          display: block;
          width: 44px;
          height: auto;
          max-width: none;
          /* Align nose of mouse with the actual click point */
          transform: translate(-3px, -21px);
          filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.25));
          transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: 4px 22px;
        }

        .mouse-img-cursor[data-hover="true"] .mouse-img {
          transform: translate(-3px, -21px) scale(1.16) rotate(-5deg);
        }

        .mouse-img-cursor[data-down="true"] .mouse-img {
          transform: translate(-3px, -21px) scale(0.9);
        }
      `}</style>
    </>
  )
}
