import { useState } from "react"
import { findItem } from "../catalog"
import { CategoryMark } from "../icons"
import { useStore } from "../store"
import {
  DURATIONS,
  fixedPrice,
  ft,
  type DurationId,
  type Mode,
  type View,
} from "../types"

export function ItemPage({ id, go }: { id: string; go: (view: View) => void }) {
  const item = findItem(id)
  const store = useStore()
  const [mode, setMode] = useState<Mode>("fix")
  const [duration, setDuration] = useState<DurationId>("1nap")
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
  const fixed = fixedPrice(item, duration)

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
              <strong>{ft(item.weekendPrice)}</strong>
            </p>
            <p>
              <span>Kaució</span>
              <strong>{ft(item.deposit)}</strong>
            </p>
          </div>
          <p className="fine">
            A kauciót akkor kapod vissza, ha a cucc egyben jön vissza. Most nem vonunk le pénzt.
            Átvétel a raktárban.
          </p>

          <fieldset className="choice">
            <legend>Meddig kéred?</legend>
            <div className="segments">
              {DURATIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={duration === option.id ? "seg on" : "seg"}
                  onClick={() => setDuration(option.id)}
                  aria-pressed={duration === option.id}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="choice">
            <legend>Fix díj vagy saját tét?</legend>
            <div className="segments">
              <button
                type="button"
                className={mode === "fix" ? "seg on" : "seg"}
                onClick={() => setMode("fix")}
                aria-pressed={mode === "fix"}
              >
                Fix díj · {ft(fixed)}
              </button>
              <button
                type="button"
                className={mode === "bid" ? "seg on" : "seg"}
                onClick={() => setMode("bid")}
                aria-pressed={mode === "bid"}
              >
                Licit
              </button>
            </div>
          </fieldset>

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
                store.putInCart({ itemId: item.id, mode: "bid", duration, amount })
                setError("")
                setAdded("Az ajánlat a kosárban van, a tét frissült.")
              }}
            />
          ) : (
            <button
              className="btn solid wide"
              onClick={() => {
                store.putInCart({ itemId: item.id, mode: "fix", duration, amount: fixed })
                setError("")
                setAdded("Bent van a kosárban.")
              }}
            >
              Kosárba · {ft(fixed)}
            </button>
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
