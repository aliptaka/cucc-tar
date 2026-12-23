import { useState } from "react"
import { findItem } from "../catalog"
import { useStore } from "../store"
import { Field } from "../shell"
import { ft, periodLabel, type Reservation, type View } from "../types"

export function CartPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  const [name, setName] = useState(store.user?.name ?? "")
  const [email, setEmail] = useState(store.user?.email ?? "")
  const [phone, setPhone] = useState("")
  const [note, setNote] = useState("")
  const [receipt, setReceipt] = useState<Reservation | null>(null)
  const [error, setError] = useState("")

  const lines = store.cart.flatMap((line) => {
    const item = findItem(line.itemId)
    if (!item) return []
    return [{ line, item }]
  })
  const rent = lines.reduce((sum, entry) => sum + entry.line.amount, 0)
  const deposit = lines.reduce((sum, entry) => sum + entry.item.deposit, 0)

  if (receipt) {
    return (
      <section className="paper-card receipt">
        <p className="stamp big flat">Szándék megvan</p>
        <h1>A foglalási kérés elment.</h1>
        <p className="lede">
          Ez még nem foglalás és nem terhelés. A raktár akkor jelez vissza, ha a cucc szabad.
          A kérés ezen a böngészőn a fiókodban is megvan, ha belépsz.
        </p>
        <ul className="plain">
          {receipt.lines.map((line) => (
            <li key={line.itemId}>
              {line.name} · {line.durationLabel} · {line.mode === "bid" ? "licit" : "fix"}{" "}
              {ft(line.amount)}
            </li>
          ))}
        </ul>
        <p>
          Kapcsolat: {receipt.contactName}, {receipt.email}, {receipt.phone}
        </p>
        <div className="row-actions">
          <button className="btn solid" onClick={() => go({ name: "home" })}>
            Vissza a polchoz
          </button>
          <button className="btn ghost" onClick={() => go({ name: "account" })}>
            Fiók
          </button>
        </div>
      </section>
    )
  }

  return (
    <div className="cart-layout">
      <section>
        <h1>Kosár</h1>
        {lines.length === 0 ? (
          <div className="empty">
            <p>A kosár üres. A tárgy oldalán a naptár dönti el, hogy fix díj vagy licit.</p>
            <button className="btn solid" onClick={() => go({ name: "home" })}>
              Polc
            </button>
          </div>
        ) : (
          <ul className="cart-list">
            {lines.map(({ line, item }) => (
              <li key={item.id}>
                <div>
                  <h2>{item.name}</h2>
                  <p>
                    {periodLabel(line.start, line.end)} · {line.mode === "bid" ? "Licit" : "Fix díj"} ·{" "}
                    {ft(line.amount)}
                  </p>
                  <p className="fine">Kaució {ft(item.deposit)}, most nem zároljuk.</p>
                </div>
                <button className="text-link" onClick={() => store.removeFromCart(item.id)}>
                  Kiveszem
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <aside className="paper-card">
        <h2>Becsült díj</h2>
        <div className="price-board">
          <p>
            <span>Bérlet vagy licit</span>
            <strong>{ft(rent)}</strong>
          </p>
          <p>
            <span>Kaució, tájékoztató</span>
            <strong>{ft(deposit)}</strong>
          </p>
        </div>
        <p className="fine">A kaució nem része a bérleti díjnak. Fizetés ezen a próbán nincs.</p>
        {store.user ? (
          <p className="note ok">Belépve: {store.user.name}</p>
        ) : (
          <p className="fine">
            A kérés belépés nélkül is elmegy.{" "}
            <button className="text-link" onClick={() => go({ name: "login" })}>
              Gyors, próba belépés
            </button>{" "}
            ha utána a fiókban akarod látni.
          </p>
        )}
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault()
            if (lines.length === 0) {
              setError("Előbb tegyél egy cuccot a kosárba.")
              return
            }
            const reservation = store.reserve({
              contactName: name.trim(),
              email: email.trim(),
              phone: phone.trim(),
              note: note.trim(),
            })
            if (!reservation) {
              setError("A kosár üres.")
              return
            }
            setReceipt(reservation)
          }}
        >
          <Field label="Neved">
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </Field>
          <Field label="Email">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field label="Telefon">
            <input value={phone} onChange={(event) => setPhone(event.target.value)} required />
          </Field>
          <Field label="Mikor jönnél érte?" hint="Szabad szöveg elég. Naptár és futár nincs.">
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} />
          </Field>
          {error ? (
            <p className="note bad" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn solid wide" type="submit" disabled={lines.length === 0}>
            Foglalási szándékot küldök
          </button>
        </form>
      </aside>
    </div>
  )
}
