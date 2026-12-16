import { useMemo, useState } from "react"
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
        <p className="stamp big flat">Polcra vár</p>
        <h1>A cuccod beérkezett a listára.</h1>
        <p className="lede">
          {done.title}, {done.category}, javasolt napidíj {ft(done.dailyPrice)}. Nóri átnézi, mielőtt
          kikerül a nyilvános polcra. Ebben a próbában a tárgy még nem jelenik meg a katalógusban.
        </p>
        <button className="btn solid" onClick={() => setDone(null)}>
          Újabb cucc
        </button>
      </section>
    )
  }

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="eyebrow">Bérbeadó út</p>
        <h1>Add be a cuccod</h1>
        <p className="lede">
          Ha ritkán kell, és máshol helyet foglal, a polcunkra kerülhet. Az első 6 hónapban nem kérünk
          raktárdíjat. Utána polcdíj, és jutalék csak akkor, ha valaki ki is viszi.
        </p>
      </header>

      <section className="rule-grid">
        <article className="rule">
          <p className="eyebrow">1–6. hónap</p>
          <h2>0 Ft raktárdíj</h2>
          <p>A polc ennyi ideig ingyen tartja a használható tárgyat. Ha nincs bérlés, költséged sincs.</p>
        </article>
        <article className="rule">
          <p className="eyebrow">7. hónaptól</p>
          <h2>{ft(SHELF_FEE)} / hó polcdíj</h2>
          <p>Plusz a sikeres bérleti díj {Math.round(COMMISSION * 100)}%-a. A kaució nem a te bevételed.</p>
        </article>
      </section>

      <section className="split">
        <div className="paper-card">
          <h2>Bevétel-becslő</h2>
          <p>Egy átlagos hónap, ha a napi díjadon viszik el.</p>
          <div className="form">
            <Field label="Napi bérleti díj, Ft">
              <input
                inputMode="numeric"
                value={daily}
                onChange={(event) => setDaily(Number(event.target.value) || 0)}
              />
            </Field>
            <Field label="Átlagosan hány napra viszik el">
              <input
                inputMode="numeric"
                value={days}
                onChange={(event) => setDays(Number(event.target.value) || 0)}
              />
            </Field>
            <Field label="Hány bérlés egy hónapban">
              <input
                inputMode="numeric"
                value={times}
                onChange={(event) => setTimes(Number(event.target.value) || 0)}
              />
            </Field>
          </div>
          <div className="receipt-lines">
            <p>
              <span>Bruttó bérleti díj</span>
              <strong>{ft(estimate.gross)}</strong>
            </p>
            <p>
              <span>Jutalék {Math.round(COMMISSION * 100)}%</span>
              <strong>− {ft(estimate.fee)}</strong>
            </p>
            <p>
              <span>Nálad marad az első 6 hónapban</span>
              <strong>{ft(estimate.early)}</strong>
            </p>
            <p>
              <span>Nálad marad a 7. hónaptól</span>
              <strong>{ft(estimate.later)}</strong>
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
          <h2>Tárgybeküldő</h2>
          <Field label="Mi az?">
            <input name="title" required placeholder="például gőztisztító" />
          </Field>
          <Field label="Kategória">
            <select name="category" defaultValue="Szerszám">
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </Field>
          <Field label="Állapot">
            <select name="condition" defaultValue="Jó">
              {CONDITIONS.map((condition) => (
                <option key={condition}>{condition}</option>
              ))}
            </select>
          </Field>
          <Field label="Rövid leírás">
            <textarea name="description" rows={4} required />
          </Field>
          <Field label="Javasolt napidíj, Ft">
            <input name="dailyPrice" inputMode="numeric" required defaultValue={2500} />
          </Field>
          <Field label="Hol van most a cucc?" hint="Kerület vagy város elég. Érte megyünk a próbában nem.">
            <input name="area" required placeholder="például Budapest, XI." />
          </Field>
          <button className="btn solid wide" type="submit">
            Beadom a raktárnak
          </button>
        </form>
      </section>
    </div>
  )
}
