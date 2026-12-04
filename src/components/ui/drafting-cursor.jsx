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
      <div ref={cursorRef} className="mouse-svg-cursor" aria-hidden="true">
        <svg
          className="mouse-svg"
          viewBox="0 0 182 109"
          width="46"
          height="28"
          fill="none"
        >
          {/* Animated Ear (anchored at base where it meets the head) */}
          <g className="mouse-ear">
            <ellipse
              cx="46"
              cy="22"
              rx="16.5"
              ry="20.5"
              transform="rotate(8 46 22)"
              fill="#333333"
            />
          </g>

          {/* Mouse Body */}
          <path
            d="M8 85 C14 66, 30 42, 54 32 C78 22, 108 26, 120 46 C129 61, 125 84, 106 96 C84 106, 38 104, 12 96 C4 93, 3 89, 8 85 Z"
            fill="#333333"
          />

          {/* Tiny Snout Tip */}
          <ellipse cx="6" cy="89" rx="4" ry="3" fill="#333333" />

          {/* White Eye */}
          <circle cx="32" cy="74" r="4.2" fill="#ffffff" />

          {/* White Foreground Ear */}
          <g className="mouse-ear-inner">
            <path
              d="M57 62 C59 50, 74 43, 89 45 C98 46, 103 52, 101 60 C98 69, 82 74, 67 72 C59 71, 56 67, 57 62 Z"
              fill="#ffffff"
            />
          </g>

          {/* Curly Tail */}
          <g className="mouse-tail">
            <path
              d="M119 64 C128 58, 138 47, 154 47 C167 47, 174 55, 171 63 C168 70, 155 71, 149 77 C144 82, 147 92, 157 93 C165 94, 171 89, 169 83 C168 80, 164 79, 161 81"
              stroke="#333333"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
      </div>

      <style>{`
        @media (hover: hover) and (pointer: fine) {
          *, *::before, *::after {
            cursor: none !important;
          }
        }

        @media (hover: none), (pointer: coarse) {
          .mouse-svg-cursor {
            display: none !important;
          }
        }

        .mouse-svg-cursor {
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

        .mouse-svg {
          display: block;
          overflow: visible;
          /* Align nose of mouse with the actual click point */
          transform: translate(-3px, -22px);
          filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.25));
          transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1);
          transform-origin: 4px 23px;
        }

        .mouse-ear {
          transform-origin: 46px 36px;
          animation: mouse-ear-twitch 2.8s ease-in-out infinite;
        }

        .mouse-ear-inner {
          transform-origin: 60px 64px;
          animation: mouse-ear-twitch 2.8s ease-in-out 0.06s infinite;
        }

        .mouse-tail {
          transform-origin: 119px 64px;
          animation: mouse-tail-sway 0.9s ease-in-out infinite alternate;
        }

        @keyframes mouse-tail-sway {
          0% {
            transform: rotate(-4deg);
          }
          100% {
            transform: rotate(5deg);
          }
        }

        @keyframes mouse-ear-twitch {
          0%, 52%, 100% {
            transform: rotate(0deg);
          }
          58% {
            transform: rotate(-11deg);
          }
          65% {
            transform: rotate(7deg);
          }
          72% {
            transform: rotate(-7deg);
          }
          79% {
            transform: rotate(3deg);
          }
          85% {
            transform: rotate(0deg);
          }
        }

        .mouse-svg-cursor[data-hover="true"] .mouse-svg {
          transform: translate(-3px, -22px) scale(1.16) rotate(-5deg);
        }

        .mouse-svg-cursor[data-hover="true"] .mouse-ear,
        .mouse-svg-cursor[data-hover="true"] .mouse-ear-inner {
          animation-duration: 1.4s;
        }

        .mouse-svg-cursor[data-hover="true"] .mouse-tail {
          animation-duration: 0.55s;
        }

        .mouse-svg-cursor[data-down="true"] .mouse-svg {
          transform: translate(-3px, -22px) scale(0.9);
        }
      `}</style>
    </>
  )
}
