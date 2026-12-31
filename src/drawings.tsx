import { useLang } from "./i18n"

export function HorseshoeFindArt() {
  const { lang } = useLang()
  const used = lang === "en" ? "USED" : "HASZNÁLT"
  const price = lang === "en" ? "4,000 Ft/day" : "4.000 Ft/nap"
  return (
    <svg className="story-svg" viewBox="0 0 180 140" role="img" aria-label={lang === "en" ? "Forged horseshoe with a price tag" : "Kovácsolt lópatkó árcédulával"}>
      <path d="M52 22v48a38 38 0 0 0 76 0V22" fill="none" stroke="#4e5d6b" strokeWidth="16" strokeLinecap="round" />
      <path d="M52 22v48a38 38 0 0 0 76 0V22" fill="none" stroke="#9aabba" strokeWidth="6" strokeLinecap="round" />
      <circle cx="52" cy="22" r="5" fill="#2f3b46" />
      <circle cx="128" cy="22" r="5" fill="#2f3b46" />
      <circle cx="62" cy="48" r="2.2" fill="#2f3b46" />
      <circle cx="118" cy="48" r="2.2" fill="#2f3b46" />
      <circle cx="70" cy="78" r="2.2" fill="#2f3b46" />
      <circle cx="110" cy="78" r="2.2" fill="#2f3b46" />
      <path d="M128 40c10 2 16 8 18 16" fill="none" stroke="#1c1915" strokeWidth="1.6" />
      <g transform="translate(104 52) rotate(8)">
        <rect width="72" height="32" rx="4" fill="#f0c14b" stroke="#1c1915" strokeWidth="2" />
        <circle cx="8" cy="9" r="2.4" fill="#fffdf8" stroke="#1c1915" strokeWidth="1.3" />
        <text x="14" y="13" fontSize="8" fontWeight="700" fill="#1c1915">{used}</text>
        <text x="8" y="25" fontSize="8" fontWeight="700" fill="#1c1915">{price}</text>
      </g>
      <path d="M30 36l5 5M26 58h7M28 78l6-2" stroke="#e0a825" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function RenterArt() {
  const { lang } = useLang()
  return (
    <svg className="story-svg" viewBox="0 0 180 140" role="img" aria-label={lang === "en" ? "Renter with the horseshoe" : "Bérlő a lópatkóval"}>
      <circle cx="72" cy="42" r="22" fill="#f3c7a4" stroke="#1c1915" strokeWidth="2.2" />
      <path d="M50 38c5-20 40-20 44 1" fill="#e15b45" stroke="#1c1915" strokeWidth="2.2" />
      <circle cx="64" cy="42" r="2" fill="#1c1915" />
      <circle cx="80" cy="42" r="2" fill="#1c1915" />
      <path d="M64 52c4 4 12 4 16 0" fill="none" stroke="#1c1915" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M46 96c3-20 14-28 26-28s23 8 26 28" fill="#1f4d38" stroke="#1c1915" strokeWidth="2.2" />
      <path d="M96 74c12 4 18 12 20 22" fill="none" stroke="#f3c7a4" strokeWidth="8" strokeLinecap="round" />
      <path d="M96 74c12 4 18 12 20 22" fill="none" stroke="#1c1915" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M122 58v20a16 16 0 0 0 32 0V58" fill="none" stroke="#4e5d6b" strokeWidth="8" strokeLinecap="round" />
      <path d="M122 58v20a16 16 0 0 0 32 0V58" fill="none" stroke="#9aabba" strokeWidth="3" strokeLinecap="round" />
      <rect x="34" y="112" width="112" height="18" rx="4" fill="#fffdf8" stroke="#1c1915" strokeWidth="1.6" strokeDasharray="4 3" />
      <text x="90" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1915">{lang === "en" ? "ON LOAN" : "KIKÖLCSÖNÖZVE"}</text>
    </svg>
  )
}

export function HappyHorseArt() {
  const { lang } = useLang()
  return (
    <svg className="story-svg horse-svg" viewBox="0 0 180 140" role="img" aria-label={lang === "en" ? "Happy horse" : "Boldog ló"}>
      <path
        d="M42 96c0-16 14-26 34-26 10 0 18 4 24 10 8-16 18-30 30-38 8 6 12 16 8 26-6 10-16 18-24 22 8 4 12 12 10 20-2 10-12 16-26 16H62c-12 0-20-8-20-18z"
        fill="#c9844a"
        stroke="#1c1915"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M124 48c8-8 24-8 34 2 8 8 8 18 0 24-10 6-24 4-32-4-6-6-6-14-2-22z"
        fill="#c9844a"
        stroke="#1c1915"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M128 42l-2-18 14 12z" fill="#c9844a" stroke="#1c1915" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M144 40l12-16 2 16z" fill="#c9844a" stroke="#1c1915" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M108 72c8-16 16-28 26-36 2 8-2 16-8 22-6 6-12 12-16 16z" fill="#6e3d1c" stroke="#1c1915" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="142" cy="54" r="3.4" fill="#1c1915" />
      <circle cx="143.2" cy="52.8" r="1.2" fill="#fffdf8" />
      <ellipse cx="154" cy="66" rx="10" ry="7" fill="#b56f3a" stroke="#1c1915" strokeWidth="2" />
      <ellipse cx="157" cy="64" rx="1.8" ry="1.3" fill="#1c1915" />
      <path d="M144 70c6 7 16 6 20-1" fill="#fffdf8" stroke="#1c1915" strokeWidth="2" strokeLinejoin="round" />
      <path d="M58 118v16M88 118v16" stroke="#1c1915" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M52 134h12M82 134h12" stroke="#1c1915" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M108 94h24a6 6 0 0 1 0 12h-24a6 6 0 0 1 0-12z" fill="#c9844a" stroke="#1c1915" strokeWidth="2.2" strokeLinejoin="round" />
      <path
        d="M136 88h5v11c0 7 4 11 9 11s9-4 9-11V88h5v12c0 10-6 16-14 16s-14-6-14-16z"
        fill="#d9c7a3"
        stroke="#1c1915"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="139" cy="92" r="1.4" fill="#9e2b2b" />
      <circle cx="161" cy="92" r="1.4" fill="#9e2b2b" />
      <circle cx="150" cy="108" r="1.4" fill="#9e2b2b" />
      <path d="M28 78c0-6 5-10 10-10s10 4 10 10-10 14-10 14-10-8-10-14z" fill="#e15b45" stroke="#1c1915" strokeWidth="1.6" />
      <path d="M162 34l2.2 4.6 5 .5-3.7 3.3 1.1 5-4.6-2.7-4.6 2.7 1.1-5-3.7-3.3 5-.5z" fill="#f0c14b" stroke="#1c1915" strokeWidth="1.1" />
      <path d="M22 48l1.6 3.4 3.6.4-2.7 2.4.8 3.6-3.3-2-3.3 2 .8-3.6-2.7-2.4 3.6-.4z" fill="#f0c14b" stroke="#1c1915" strokeWidth="1" />
    </svg>
  )
}

export function WarehouseArt() {
  const { lang } = useLang()
  return (
    <svg className="about-svg" viewBox="0 0 360 280" role="img" aria-label={lang === "en" ? "Warehouse crew in front of the shelves" : "Raktárosok a polcok előtt"}>
      <rect x="28" y="36" width="70" height="36" rx="4" fill="#e15b45" stroke="#1c1915" strokeWidth="2" />
      <circle cx="128" cy="54" r="16" fill="#1f4d38" stroke="#1c1915" strokeWidth="2" />
      <rect x="250" y="40" width="78" height="28" rx="3" fill="#fffdf8" stroke="#1c1915" strokeWidth="2" />
      <text x="262" y="58" fontSize="11" fontWeight="700" fill="#1c1915">{lang === "en" ? "FINDS" : "KINCSEK"}</text>
      <rect x="24" y="78" width="312" height="12" rx="6" fill="#8a5a32" stroke="#1c1915" strokeWidth="2" />
      <rect x="24" y="148" width="312" height="12" rx="6" fill="#8a5a32" stroke="#1c1915" strokeWidth="2" />
      <circle cx="128" cy="196" r="22" fill="#f3c7a4" stroke="#1c1915" strokeWidth="2" />
      <circle cx="120" cy="194" r="5" fill="none" stroke="#1c1915" strokeWidth="1.6" />
      <circle cx="136" cy="194" r="5" fill="none" stroke="#1c1915" strokeWidth="1.6" />
      <path d="M125 194h6" stroke="#1c1915" strokeWidth="1.6" />
      <path d="M120 206c4 4 12 4 16 0" fill="none" stroke="#1c1915" strokeWidth="1.6" />
      <path d="M104 248c2-22 12-30 24-30s22 8 24 30" fill="#f0c14b" stroke="#1c1915" strokeWidth="2" />
      <circle cx="214" cy="196" r="22" fill="#f3c7a4" stroke="#1c1915" strokeWidth="2" />
      <path d="M194 190c4-16 36-16 40 0" fill="#1c1915" />
      <circle cx="206" cy="196" r="1.8" fill="#1c1915" />
      <circle cx="222" cy="196" r="1.8" fill="#1c1915" />
      <path d="M206 206c4 4 12 4 16 0" fill="none" stroke="#1c1915" strokeWidth="1.6" />
      <path d="M190 248c2-22 12-30 24-30s22 8 24 30" fill="#e15b45" stroke="#1c1915" strokeWidth="2" />
      <rect x="128" y="228" width="104" height="22" rx="3" fill="#fffdf8" stroke="#1c1915" strokeWidth="1.6" />
      <text x="180" y="243" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1c1915">{lang === "en" ? "THE CREW" : "A RAKTÁROSOK"}</text>
    </svg>
  )
}
