import { useMemo, useState } from "react"
import { useLang } from "../i18n"
import { useStore } from "../store"
import { Field } from "../shell"
import {
  CATEGORIES,
  COMMISSION,
  SHELF_FEE,
  ft,
  type Category,
  type Condition,
  type Submission,
} from "../types"

const CONDITIONS: Condition[] = ["Kiváló", "Jó", "Használt, de bírja"]

export function SubmitPage() {
  const store = useStore()
  const { t, locale, categoryLabel, conditionLabel } = useLang()
  const [daily, setDaily] = useState(2500)
  const [days, setDays] = useState(2)
  const [times, setTimes] = useState(3)
  const [done, setDone] = useState<Submission | null>(null)

  const estimate = useMemo(() => {
    const gross = Math.max(0, daily) * Math.max(0, days) * Math.max(0, times)
    const fee = Math.round(gross * COMMISSION)
    return {
      gross,
      fee,
      early: gross - fee,
      later: gross - fee - SHELF_FEE,
    }
  }, [daily, days, times])

  if (done) {
    return (
      <section className="paper-card receipt">
        <p className="stamp big flat">{t("submitWait")}</p>
        <h1>{t("submitArrived")}</h1>
        <p className="lede">
          {t("submitArrivedText", {
            title: done.title,
            category: categoryLabel(done.category),
            price: ft(done.dailyPrice, locale),
          })}
        </p>
        <button className="btn solid" onClick={() => setDone(null)}>
          {t("anotherItem")}
        </button>
      </section>
    )
  }

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="eyebrow">{t("lenderPath")}</p>
        <h1>{t("submitTitle")}</h1>
        <p className="lede">{t("submitLede")}</p>
      </header>

      <section className="rule-grid">
        <article className="rule">
          <p className="eyebrow">{t("months16")}</p>
          <h2>{t("freeShelf")}</h2>
          <p>{t("shelfKeeps")}</p>
        </article>
        <article className="rule">
          <p className="eyebrow">{t("fromMonth7")}</p>
          <h2>{t("monthlyShelf", { price: ft(SHELF_FEE, locale) })}</h2>
          <p>{t("monthlyShelfText", { pct: Math.round(COMMISSION * 100) })}</p>
        </article>
      </section>

      <section className="split">
        <div className="paper-card">
          <h2>{t("incomeEst")}</h2>
          <p>{t("incomeEstLede")}</p>
          <div className="form">
            <Field label={t("dailyRentFt")}>
              <input
                inputMode="numeric"
                value={daily}
                onChange={(event) => setDaily(Number(event.target.value) || 0)}
              />
            </Field>
            <Field label={t("avgDays")}>
              <input
                inputMode="numeric"
                value={days}
                onChange={(event) => setDays(Number(event.target.value) || 0)}
              />
            </Field>
            <Field label={t("rentsMonth")}>
              <input
                inputMode="numeric"
                value={times}
                onChange={(event) => setTimes(Number(event.target.value) || 0)}
              />
            </Field>
          </div>
          <div className="receipt-lines">
            <p>
              <span>{t("grossRent")}</span>
              <strong>{ft(estimate.gross, locale)}</strong>
            </p>
            <p>
              <span>{t("commission", { pct: Math.round(COMMISSION * 100) })}</span>
              <strong>− {ft(estimate.fee, locale)}</strong>
            </p>
            <p>
              <span>{t("keepEarly")}</span>
              <strong>{ft(estimate.early, locale)}</strong>
            </p>
            <p>
              <span>{t("keepLater")}</span>
              <strong>{ft(estimate.later, locale)}</strong>
            </p>
          </div>
        </div>

        <form
          className="paper-card form"
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const submission = store.submitItem({
              title: String(data.get("title") ?? "").trim(),
              category: String(data.get("category")) as Category,
              condition: String(data.get("condition")) as Condition,
              description: String(data.get("description") ?? "").trim(),
              dailyPrice: Number(data.get("dailyPrice")) || 0,
              area: String(data.get("area") ?? "").trim(),
            })
            setDone(submission)
          }}
        >
          <h2>{t("submitForm")}</h2>
          <Field label={t("whatIs")}>
            <input name="title" required placeholder={t("whatIsPh")} />
          </Field>
          <Field label={t("category")}>
            <select name="category" defaultValue="Szerszám">
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {categoryLabel(category)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("condition")}>
            <select name="condition" defaultValue="Jó">
              {CONDITIONS.map((condition) => (
                <option key={condition} value={condition}>
                  {conditionLabel(condition)}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t("shortDesc")}>
            <textarea name="description" rows={4} required />
          </Field>
          <Field label={t("suggestedDaily")}>
            <input name="dailyPrice" inputMode="numeric" required defaultValue={2500} />
          </Field>
          <Field label={t("whereNow")} hint={t("whereHint")}>
            <input name="area" required placeholder={t("wherePh")} />
          </Field>
          <button className="btn solid wide" type="submit">
            {t("submitToStore")}
          </button>
        </form>
      </section>
    </div>
  )
}
