/**
 * Forma 3D abstracta (ribbon/helicoide) en gris translúcido que flota detrás del hero.
 * Renderizada en #c7c7c7 → #8f8f8f, solo atmósfera, no un objeto literal.
 * (DESIGN.md — Imagery)
 */
export default function HeroGraphic() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden">
      <svg
        width="1100"
        height="640"
        viewBox="0 0 1100 640"
        fill="none"
        className="mt-[-40px] max-w-none opacity-45"
        focusable="false"
      >
        <defs>
          <linearGradient id="ribbon-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#cfcfcf" />
            <stop offset="1" stopColor="#8f8f8f" />
          </linearGradient>
          <linearGradient id="ribbon-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e2e2e2" />
            <stop offset="1" stopColor="#b7b7b7" />
          </linearGradient>
        </defs>
        <path
          d="M-80 470 C 160 350, 300 520, 480 450 C 660 380, 780 280, 1120 320"
          stroke="url(#ribbon-a)"
          strokeWidth="66"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M-80 540 C 220 430, 360 590, 540 510 C 720 430, 820 350, 1120 390"
          stroke="url(#ribbon-b)"
          strokeWidth="46"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M 40 260 C 260 180, 430 330, 600 280 C 760 230, 860 170, 1120 210"
          stroke="url(#ribbon-a)"
          strokeWidth="30"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    </div>
  )
}