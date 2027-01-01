import type { Category } from "./types"

const common = {
  width: 48,
  height: 48,
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}

export function CategoryMark({ category }: { category: Category }) {
  return (
    <svg {...common} aria-hidden="true">
      {category === "Szerszám" && (
        <>
          <path d="M14 30 30 14l4 4-16 16" />
          <path d="M28 12l8-4 4 4-4 8" />
          <path d="M18 34l-6 6" />
        </>
      )}
      {category === "Sport" && (
        <>
          <circle cx="24" cy="24" r="10" />
          <path d="M14 24h20M24 14c3 3 3 17 0 20M24 14c-3 3-3 17 0 20" />
        </>
      )}
      {category === "Kert" && (
        <>
          <path d="M24 40V22" />
          <path d="M24 26c-8-2-12-10-10-16 8 2 12 8 10 16Z" />
          <path d="M24 24c8-2 14-8 12-16-8 1-12 8-12 16Z" />
        </>
      )}
      {category === "Babaholmi" && (
        <>
          <circle cx="18" cy="16" r="5" />
          <path d="M12 40c1-8 4-12 6-12h8c6 0 8 4 9 8" />
          <path d="M16 28h12" />
        </>
      )}
      {category === "Konyha" && (
        <>
          <path d="M16 18h16v14a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6V18Z" />
          <path d="M20 18v-4M28 18v-4" />
        </>
      )}
      {category === "Műszaki" && (
        <>
          <rect x="10" y="16" width="22" height="16" rx="2" />
          <path d="M32 22h6v8h-6M16 36v4M26 36v4M14 40h14" />
        </>
      )}
      {category === "Furcsaságok" && (
        <path
          fill="currentColor"
          stroke="none"
          fillRule="evenodd"
          d="M11 8h9v4h-4v12.2a8 8 0 0 0 16 0V12h-4V8h9v16.2a13 13 0 0 1-26 0V8Zm6.2 8.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm13.6 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm-12.2 8.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm10.8 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z"
        />
      )}
    </svg>
  )
}

export function HorseshoeArt() {
  return (
    <div className="horseshoe">
      <svg viewBox="0 0 280 250" role="img" aria-label="Patkó, rajta a polc vegyes kínálata">
        <path
          d="M58 42v96a82 82 0 0 0 164 0V42"
          fill="none"
          stroke="#2a211b"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M58 42v96a82 82 0 0 0 164 0V42"
          fill="none"
          stroke="#f6efe4"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="58" cy="42" r="7" fill="#9e2b2b" />
        <circle cx="222" cy="42" r="7" fill="#9e2b2b" />
      </svg>
      <span className="float-tag t1">fúró</span>
      <span className="float-tag t2">sátor</span>
      <span className="float-tag t3">babakocsi</span>
      <span className="float-tag t4">projektor</span>
      <span className="float-tag t5">fűnyíró</span>
      <span className="float-tag t6">gofrisütő</span>
      <p className="horseshoe-caption">akár még ilyet is találhatsz</p>
    </div>
  )
}
