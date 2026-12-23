import { useState } from "react"
import { findItem } from "../catalog"
import { useLang } from "../i18n"
import { useStore } from "../store"
import { Field } from "../shell"
import { ft, periodLabel, type Reservation, type View } from "../types"

export function CartPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  const { t, locale, itemCopy } = useLang()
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
        <p className="stamp big flat">{t("receiptStamp")}</p>
        <h1>{t("receiptTitle")}</h1>
        <p className="lede">{t("receiptLede")}</p>
        <ul className="plain">
          {receipt.lines.map((line) => (
            <li key={line.itemId}>
              {line.name} · {line.durationLabel} · {line.mode === "bid" ? t("cartBid") : t("cartFix")}{" "}
              {ft(line.amount, locale)}
            </li>
          ))}
        </ul>
        <p>{t("contactLine", { name: receipt.contactName, email: receipt.email, phone: receipt.phone })}</p>
        <div className="row-actions">
          <button className="btn solid" onClick={() => go({ name: "home" })}>
            {t("backShelf")}
          </button>
          <button className="btn ghost" onClick={() => go({ name: "account" })}>
            {t("account")}
          </button>
        </div>
      </section>
    )
  }

  return (
    <div className="cart-layout">
      <section>
        <h1>{t("cartTitle")}</h1>
        {lines.length === 0 ? (
          <div className="empty">
            <p>{t("cartEmpty")}</p>
            <button className="btn solid" onClick={() => go({ name: "home" })}>
              {t("shelf")}
            </button>
          </div>
        ) : (
          <ul className="cart-list">
            {lines.map(({ line, item }) => (
              <li key={item.id}>
                <div>
                  <h2>{itemCopy(item).name}</h2>
                  <p>
                    {periodLabel(line.start, line.end, locale)} · {line.mode === "bid" ? t("cartBid") : t("cartFix")} ·{" "}
                    {ft(line.amount, locale)}
                  </p>
                  <p className="fine">{t("depositHold", { price: ft(item.deposit, locale) })}</p>
                </div>
                <button className="text-link" onClick={() => store.removeFromCart(item.id)}>
                  {t("remove")}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <aside className="paper-card">
        <h2>{t("estimateTitle")}</h2>
        <div className="price-board">
          <p>
            <span>{t("rentOrBid")}</span>
            <strong>{ft(rent, locale)}</strong>
          </p>
          <p>
            <span>{t("depositInfo")}</span>
            <strong>{ft(deposit, locale)}</strong>
          </p>
        </div>
        <p className="fine">{t("depositFine")}</p>
        {store.user ? (
          <p className="note ok">{t("loggedIn", { name: store.user.name })}</p>
        ) : (
          <p className="fine">
            {t("cartGuest")}{" "}
            <button className="text-link" onClick={() => go({ name: "login" })}>
              {t("quickLogin")}
            </button>{" "}
            {t("cartGuestAfter")}
          </p>
        )}
        <form
          className="form"
          onSubmit={(event) => {
            event.preventDefault()
            if (lines.length === 0) {
              setError(t("cartNeedItem"))
              return
            }
            const reservation = store.reserve({
              contactName: name.trim(),
              email: email.trim(),
              phone: phone.trim(),
              note: note.trim(),
              locale,
              itemName: (itemId) => {
                const item = findItem(itemId)
                return item ? itemCopy(item).name : itemId
              },
            })
            if (!reservation) {
              setError(t("cartEmptyErr"))
              return
            }
            setReceipt(reservation)
          }}
        >
          <Field label={t("yourName")}>
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </Field>
          <Field label={t("email")}>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </Field>
          <Field label={t("phone")}>
            <input value={phone} onChange={(event) => setPhone(event.target.value)} required />
          </Field>
          <Field label={t("pickupWhen")} hint={t("pickupHint")}>
            <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} />
          </Field>
          {error ? (
            <p className="note bad" role="alert">
              {error}
            </p>
          ) : null}
          <button className="btn solid wide" type="submit" disabled={lines.length === 0}>
            {t("sendIntent")}
          </button>
        </form>
      </aside>
    </div>
  )
}
