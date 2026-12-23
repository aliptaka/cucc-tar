import { useMemo, useState } from "react"
import { findItem } from "../catalog"
import { CategoryMark } from "../icons"
import { useStore } from "../store"
import {
  MAX_RENT_DAYS,
  daysInRange,
  fixedPrice,
  ft,
  isBidDay,
  isoDate,
  parseIso,
  periodLabel,
  periodMode,
  todayIso,
  type View,
} from "../types"

const WEEKDAYS = ["H", "K", "Sze", "Cs", "P", "Szo", "V"]

export function ItemPage({ id, go }: { id: string; go: (view: View) => void }) {
  const item = findItem(id)
  const store = useStore()
  const [start, setStart] = useState("")
  const [end, setEnd] = useState("")
  const [error, setError] = useState("")
  const [added, setAdded] = useState("")

  if (!item) {
    return (
      <div className="empty">
        <p>Ez a cédula már nincs a polcon.</p>
        <button className="btn ghost" onClick={() => go({ name: "home" })}>
          Vissza a polchoz
        </button>
      </div>
    )
  }

  const bid = store.liveBid(item.id, item.currentBid)
  const count = store.liveBidCount(item.id, item.bidCount)
  const rangeReady = Boolean(start && end)
  const mode = rangeReady ? periodMode(start, end) : null
  const days = rangeReady ? daysInRange(start, end).length : 0
  const fixed = rangeReady && mode === "fix" ? fixedPrice(item, start, end) : 0

  const pickDay = (iso: string) => {
    setAdded("")
    setError("")
    if (!start || (start && end)) {
      setStart(iso)
      setEnd("")
      return
    }
    const nextStart = iso < start ? iso : start
    const nextEnd = iso < start ? start : iso
    if (daysInRange(nextStart, nextEnd).length > MAX_RENT_DAYS) {
      setError(`Legfeljebb ${MAX_RENT_DAYS} napot lehet kérni.`)
      return
    }
    setStart(nextStart)
    setEnd(nextEnd)
  }

  return (
    <article className="detail">
      <button className="text-link" onClick={() => go({ name: "home" })}>
        ← Vissza a polchoz
      </button>
      <div className="detail-grid">
        <div className={`stage cat-${slug(item.category)}`}>
          <CategoryMark category={item.category} />
          <span className="stamp big">{item.condition}</span>
          <p className="stage-caption">{item.category}</p>
        </div>
        <div className="detail-copy">
          <p className="kicker">
            {item.category} · beadta {item.owner}
          </p>
          <h1>{item.name}</h1>
          <p className="lede">{item.description}</p>
          <ul className="includes">
            {item.includes.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
          <div className="price-board">
            <p>
              <span>Napi díj</span>
              <strong>{ft(item.dailyPrice)}</strong>
            </p>
            <p>
              <span>Hétvége</span>
              <strong>licites időszak</strong>
            </p>
            <p>
              <span>Kaució</span>
              <strong>{ft(item.deposit)}</strong>
            </p>
          </div>
          <p className="fine">
            A naptárban választod ki az időszakot. Ha van benne hétvége, az egész bérlés licitre megy.
            Ha csak hétköznap van benne, fix díjas. A kauciót akkor kapod vissza, ha a cucc egyben jön
            vissza. Most nem vonunk le pénzt. Átvétel a raktárban.
          </p>

          <fieldset className="choice">
            <legend>Melyik időszakra kéred?</legend>
            <RentalCalendar start={start} end={end} onPick={pickDay} />
            <p className="cal-legend">
              <span className="cal-dot fix" /> Hétköznap: fix díj
              <span className="cal-dot bid" /> Hétvége: licit
            </p>
          </fieldset>

          {!rangeReady ? (
            <p className="fine">Előbb jelöld ki a kezdő és a záró napot.</p>
          ) : (
            <>
              <p className="note ok">
                {periodLabel(start, end)} · {days} nap · {mode === "bid" ? "licit, mert van benne hétvége" : "fix díjas időszak"}
              </p>
              {mode === "bid" ? (
                <BidBox
                  current={bid}
                  count={count}
                  onOffer={(amount) => {
                    const ok = store.placeBid(item.id, amount)
                    if (!ok) {
                      setError(`A tét legyen nagyobb, mint ${ft(bid)}.`)
                      setAdded("")
                      return
                    }
                    store.putInCart({ itemId: item.id, mode: "bid", start, end, amount })
                    setError("")
                    setAdded("Az ajánlat a kosárban van, a tét frissült.")
                  }}
                />
              ) : (
                <button
                  className="btn solid wide"
                  onClick={() => {
                    store.putInCart({ itemId: item.id, mode: "fix", start, end, amount: fixed })
                    setError("")
                    setAdded("Bent van a kosárban.")
                  }}
                >
                  Kosárba · {ft(fixed)}
                </button>
              )}
            </>
          )}
          {error ? (
            <p className="note bad" role="alert">
              {error}
            </p>
          ) : null}
          {added ? <p className="note ok">{added}</p> : null}
          {added ? (
            <button className="btn ghost" onClick={() => go({ name: "cart" })}>
              Tovább a kosárhoz
            </button>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function RentalCalendar({
  start,
  end,
  onPick,
}: {
  start: string
  end: string
  onPick: (iso: string) => void
}) {
  const today = todayIso()
  const months = useMemo(() => upcomingMonths(18), [])

  return (
    <div className="rental-cal">
      <div className="cal-week">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="cal-scroll">
        {months.map((month) => {
          const monthLabel = month.toLocaleDateString("hu-HU", { month: "long" })
          const cells = monthCells(month)
          return (
            <section key={`${month.getFullYear()}-${month.getMonth()}`} className="cal-month-block">
              {month.getMonth() === 0 ? <p className="cal-year">{month.getFullYear()}</p> : null}
              <p className="cal-month">{monthLabel}</p>
              <div className="cal-grid">
                {cells.map((iso, index) => {
                  if (!iso) return <span key={`empty-${month.getMonth()}-${index}`} />
                  const past = iso < today
                  const selected = Boolean(start && iso >= start && iso <= (end || start))
                  const bid = isBidDay(iso)
                  return (
                    <button
                      key={iso}
                      type="button"
                      className={`cal-day${bid ? " bid" : " fix"}${selected ? " on" : ""}`}
                      disabled={past}
                      onClick={() => onPick(iso)}
                      aria-pressed={selected}
                      aria-label={`${iso}, ${bid ? "licites nap" : "fix díjas nap"}`}
                    >
                      {parseIso(iso).getDate()}
                    </button>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function upcomingMonths(count: number) {
  const now = new Date()
  return Array.from({ length: count }, (_, index) => new Date(now.getFullYear(), now.getMonth() + index, 1))
}

function monthCells(month: Date) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1)
  const startPad = (first.getDay() + 6) % 7
  const lastDate = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: (string | null)[] = Array.from({ length: startPad }, () => null)
  for (let day = 1; day <= lastDate; day += 1) {
    cells.push(isoDate(new Date(month.getFullYear(), month.getMonth(), day)))
  }
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function BidBox({
  current,
  count,
  onOffer,
}: {
  current: number
  count: number
  onOffer: (amount: number) => void
}) {
  const [raw, setRaw] = useState(String(current + 500))
  return (
    <form
      className="bid-box"
      onSubmit={(event) => {
        event.preventDefault()
        const amount = Number(raw)
        if (!Number.isFinite(amount)) return
        onOffer(Math.round(amount))
      }}
    >
      <p className="current-bid">
        <span>Aktuális tét</span>
        <strong>{ft(current)}</strong>
        <small>{count} ajánlat ezen a gépen és a nyitó téten együtt</small>
      </p>
      <label className="field">
        <span>Saját ajánlat, Ft</span>
        <input
          inputMode="numeric"
          value={raw}
          onChange={(event) => setRaw(event.target.value.replace(/[^\d]/g, ""))}
          required
        />
      </label>
      <button className="btn solid wide" type="submit">
        Ajánlat
      </button>
    </form>
  )
}

function slug(category: string) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}
