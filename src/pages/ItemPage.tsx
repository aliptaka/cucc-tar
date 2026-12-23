import { useEffect, useMemo, useState } from "react"
import { findItem } from "../catalog"
import { CategoryMark } from "../icons"
import { useLang } from "../i18n"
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
  type Item,
  type View,
} from "../types"

const BID_STEP = 50

export function ItemPage({ id, go }: { id: string; go: (view: View) => void }) {
  const item = findItem(id)
  const store = useStore()
  const { t, locale, categoryLabel, conditionLabel, itemCopy } = useLang()
  const [start, setStart] = useState("")
  const [end, setEnd] = useState("")
  const [error, setError] = useState("")
  const [added, setAdded] = useState("")

  useEffect(() => {
    setStart("")
    setEnd("")
    setError("")
    setAdded("")
  }, [id])

  if (!item) {
    return (
      <div className="empty">
        <p>{t("missingItem")}</p>
        <button className="btn ghost" onClick={() => go({ name: "home" })}>
          {t("backShelf")}
        </button>
      </div>
    )
  }

  const copy = itemCopy(item)
  const bid = store.liveBid(item.id, item.currentBid)
  const count = store.liveBidCount(item.id, item.bidCount)
  const rangeReady = Boolean(start && end)
  const mode = rangeReady ? periodMode(item, start, end) : null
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
      setError(t("maxDays", { n: MAX_RENT_DAYS }))
      return
    }
    setStart(nextStart)
    setEnd(nextEnd)
  }

  return (
    <article className="detail">
      <button className="text-link" onClick={() => go({ name: "home" })}>
        {t("backShelfArrow")}
      </button>
      <div className="detail-grid">
        <div className={`stage cat-${slug(item.category)}`}>
          <CategoryMark category={item.category} />
          <span className="stamp big">{conditionLabel(item.condition)}</span>
          <p className="stage-caption">{categoryLabel(item.category)}</p>
        </div>
        <div className="detail-copy">
          <p className="kicker">{t("listedBy", { category: categoryLabel(item.category), owner: item.owner })}</p>
          <h1>{copy.name}</h1>
          <p className="lede">{copy.description}</p>
          <ul className="includes">
            {copy.includes.map((part) => (
              <li key={part}>{part}</li>
            ))}
          </ul>
          <div className="price-board">
            <p>
              <span>{t("dailyFee")}</span>
              <strong>{ft(item.dailyPrice, locale)}</strong>
            </p>
            <p>
              <span>{t("bidPeriod")}</span>
              <strong>{t("bidPeriodValue")}</strong>
            </p>
            <p>
              <span>{t("deposit")}</span>
              <strong>{ft(item.deposit, locale)}</strong>
            </p>
          </div>
          <p className="fine">{t("itemFine")}</p>

          <fieldset className="choice">
            <legend>{t("pickPeriod")}</legend>
            <RentalCalendar item={item} start={start} end={end} onPick={pickDay} />
            <p className="cal-legend">
              <span>
                <span className="cal-dot fix" /> {t("legendFix")}
              </span>
              <span className="legend-bid">
                <span className="cal-dot bid" /> {t("legendBid")}
                <BidTip />
              </span>
            </p>
          </fieldset>

          {!rangeReady ? (
            <p className="fine">{t("pickEnds")}</p>
          ) : (
            <>
              <p className="period-note">
                <span>
                  {periodLabel(start, end, locale)} · {t("dayCount", { n: days })}
                </span>
                <strong className={mode === "bid" ? "mode-bid" : "mode-fix"}>
                  {mode === "bid" ? t("modeBidLong") : t("modeFixLong")}
                </strong>
              </p>
              {mode === "bid" ? (
                <BidBox
                  current={bid}
                  count={count}
                  onOffer={(amount) => {
                    const ok = store.placeBid(item.id, amount)
                    if (!ok) {
                      setError(t("bidTooLow", { price: ft(bid, locale) }))
                      setAdded("")
                      return
                    }
                    store.putInCart({ itemId: item.id, mode: "bid", start, end, amount })
                    setError("")
                    setAdded(t("bidInCart"))
                  }}
                />
              ) : (
                <button
                  className="btn solid wide"
                  onClick={() => {
                    store.putInCart({ itemId: item.id, mode: "fix", start, end, amount: fixed })
                    setError("")
                    setAdded(t("inCart"))
                  }}
                >
                  {t("addCart", { price: ft(fixed, locale) })}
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
              {t("toCart")}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  )
}

function BidTip() {
  const { t } = useLang()
  return (
    <span className="info-tip">
      <button type="button" className="info-btn" aria-label={t("bidTipAria")} aria-describedby="bid-tip">
        i
      </button>
      <span className="tip" id="bid-tip" role="tooltip">
        {t("bidTip")}
      </span>
    </span>
  )
}

function RentalCalendar({
  item,
  start,
  end,
  onPick,
}: {
  item: Item
  start: string
  end: string
  onPick: (iso: string) => void
}) {
  const { t, locale } = useLang()
  const today = todayIso()
  const months = useMemo(() => upcomingMonths(18), [])
  const weekdays = [
    t("weekdayMon"),
    t("weekdayTue"),
    t("weekdayWed"),
    t("weekdayThu"),
    t("weekdayFri"),
    t("weekdaySat"),
    t("weekdaySun"),
  ]

  return (
    <div className="rental-cal">
      <div className="cal-week">
        {weekdays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
      <div className="cal-scroll">
        {months.map((month) => {
          const monthLabel = month.toLocaleDateString(locale, { month: "long" })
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
                  const bid = isBidDay(item, iso)
                  return (
                    <button
                      key={iso}
                      type="button"
                      className={`cal-day${bid ? " bid" : " fix"}${selected ? " on" : ""}`}
                      disabled={past}
                      onClick={() => onPick(iso)}
                      aria-pressed={selected}
                      aria-label={`${iso}, ${bid ? t("dayBid") : t("dayFix")}`}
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
  const { t, locale } = useLang()
  const floor = current + BID_STEP
  const [raw, setRaw] = useState(String(Math.max(floor, current + 500)))

  const amount = Number(raw)
  const safeAmount = Number.isFinite(amount) ? amount : floor

  const bump = (delta: number) => {
    const next = Math.max(floor, Math.round((Number.isFinite(amount) ? amount : floor) + delta))
    setRaw(String(next))
  }

  return (
    <form
      className="bid-box"
      onSubmit={(event) => {
        event.preventDefault()
        if (!Number.isFinite(amount)) return
        onOffer(Math.round(amount))
      }}
    >
      <p className="current-bid">
        <span>{t("currentBid")}</span>
        <strong>{ft(current, locale)}</strong>
      </p>
      <p className="bid-count">{t("bidCount", { n: count })}</p>
      <div className="bid-row">
        <label className="bid-label" htmlFor="own-bid">
          {t("ownBid")}
        </label>
        <div className="bid-stepper">
          <button type="button" className="step-btn" onClick={() => bump(-BID_STEP)} aria-label={t("bidDown")}>
            −
          </button>
          <span className="bid-input">
            <input
              id="own-bid"
              inputMode="numeric"
              value={raw}
              onChange={(event) => setRaw(event.target.value.replace(/[^\d]/g, ""))}
              required
            />
            <span className="type-hint" title={t("bidTypeHint")} aria-hidden="true">
              <PencilIcon />
            </span>
          </span>
          <button type="button" className="step-btn" onClick={() => bump(BID_STEP)} aria-label={t("bidUp")}>
            +
          </button>
        </div>
      </div>
      <button className="btn solid wide" type="submit" disabled={safeAmount <= current}>
        {t("placeBid")}
      </button>
    </form>
  )
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M4 16.5V20h3.5L18 9.5 14.5 6 4 16.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M13.2 7.3 16.7 10.8" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function slug(category: string) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}
