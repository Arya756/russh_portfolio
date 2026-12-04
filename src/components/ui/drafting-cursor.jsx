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
      <div ref={cursorRef} className="paw-cursor" aria-hidden="true">
        <svg
          className="paw-svg"
          viewBox="0 0 40 40"
          width="32"
          height="32"
          fill="none"
        >
          {/* Outer paw silhouette */}
          <path
            d="M20 35.5c-5.8 0-10.5-3.4-10.5-8.2 0-3.2 2.1-6.5 4.8-8.2 1.6-1 3.5-1.6 5.7-1.6s4.1.6 5.7 1.6c2.7 1.7 4.8 5 4.8 8.2 0 4.8-4.7 8.2-10.5 8.2Z"
            fill="#fbf7ee"
            stroke="#181424"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Toe beans outer shells */}
          <ellipse cx="9.2" cy="17.2" rx="3.4" ry="4.4" transform="rotate(-18 9.2 17.2)" fill="#fbf7ee" stroke="#181424" strokeWidth="1.9" />
          <ellipse cx="15.8" cy="11.2" rx="3.4" ry="4.6" transform="rotate(-6 15.8 11.2)" fill="#fbf7ee" stroke="#181424" strokeWidth="1.9" />
          <ellipse cx="24.2" cy="11.2" rx="3.4" ry="4.6" transform="rotate(6 24.2 11.2)" fill="#fbf7ee" stroke="#181424" strokeWidth="1.9" />
          <ellipse cx="30.8" cy="17.2" rx="3.4" ry="4.4" transform="rotate(18 30.8 17.2)" fill="#fbf7ee" stroke="#181424" strokeWidth="1.9" />

          {/* Pink toe pads */}
          <ellipse cx="9.2" cy="17.4" rx="1.7" ry="2.3" transform="rotate(-18 9.2 17.4)" className="paw-pad" />
          <ellipse cx="15.8" cy="11.4" rx="1.7" ry="2.4" transform="rotate(-6 15.8 11.4)" className="paw-pad" />
          <ellipse cx="24.2" cy="11.4" rx="1.7" ry="2.4" transform="rotate(6 24.2 11.4)" className="paw-pad" />
          <ellipse cx="30.8" cy="17.4" rx="1.7" ry="2.3" transform="rotate(18 30.8 17.4)" className="paw-pad" />

          {/* Main center pad */}
          <path
            d="M20 32.2c-3.5 0-6.2-1.8-6.2-4.3 0-1.9 1.6-4.2 3.5-5 .8-.3 1.7-.5 2.7-.5s1.9.2 2.7.5c1.9.8 3.5 3.1 3.5 5 0 2.5-2.7 4.3-6.2 4.3Z"
            className="paw-pad"
          />
        </svg>
      </div>

      <style>{`
        @media (hover: hover) and (pointer: fine) {
          *, *::before, *::after {
            cursor: none !important;
          }
        }

        @media (hover: none), (pointer: coarse) {
          .paw-cursor {
            display: none !important;
          }
        }

        .paw-cursor {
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

        .paw-svg {
          display: block;
          transform: translate(-10px, -6px) rotate(-18deg);
          filter: drop-shadow(0 2px 5px rgba(24, 20, 36, 0.28));
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: center center;
        }

        .paw-pad {
          fill: #E4826A;
          transition: fill 0.2s ease;
        }

        .paw-cursor[data-hover="true"] .paw-svg {
          transform: translate(-10px, -6px) rotate(-10deg) scale(1.18);
        }

        .paw-cursor[data-hover="true"] .paw-pad {
          fill: #d96b50;
        }

        .paw-cursor[data-down="true"] .paw-svg {
          transform: translate(-10px, -6px) rotate(-14deg) scale(0.88);
        }
      `}</style>
    </>
  )
}
