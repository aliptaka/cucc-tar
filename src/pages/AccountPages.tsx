import { useState } from "react"
import { useLang } from "../i18n"
import { useStore } from "../store"
import { Field } from "../shell"
import { ft, type View } from "../types"

export function LoginPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  const { t } = useLang()
  const [name, setName] = useState(store.user?.name ?? "")
  const [email, setEmail] = useState(store.user?.email ?? "")

  return (
    <section className="paper-card narrow">
      <p className="eyebrow">{t("loginEyebrow")}</p>
      <h1>{t("loginTitle")}</h1>
      <p className="lede">{t("loginLede")}</p>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault()
          store.login({ name: name.trim(), email: email.trim() })
          go({ name: "account" })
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
        <button className="btn solid wide" type="submit">
          {t("loginSubmit")}
        </button>
      </form>
    </section>
  )
}

export function AccountPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  const { t, locale, categoryLabel, conditionLabel } = useLang()
  if (!store.user) {
    return (
      <section className="empty">
        <h1>{t("accountLocked")}</h1>
        <p>{t("accountLockedText")}</p>
        <button className="btn solid" onClick={() => go({ name: "login" })}>
          {t("loginSubmit")}
        </button>
      </section>
    )
  }

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="eyebrow">{t("account")}</p>
        <h1>{store.user.name}</h1>
        <p className="lede">{store.user.email}</p>
        <button className="btn ghost" onClick={() => store.logout()}>
          {t("logout")}
        </button>
      </header>
      <section className="split">
        <div className="paper-card">
          <h2>{t("reservations")}</h2>
          {store.reservations.length === 0 ? (
            <p>{t("noReservations")}</p>
          ) : (
            <ul className="plain">
              {store.reservations.map((reservation) => (
                <li key={reservation.id}>
                  <strong>{reservation.contactName}</strong>
                  <span>
                    {new Date(reservation.createdAt).toLocaleString(locale)} · {reservation.phone}
                  </span>
                  <span>
                    {reservation.lines
                      .map((line) => `${line.name} (${ft(line.amount, locale)})`)
                      .join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="paper-card">
          <h2>{t("submissions")}</h2>
          {store.submissions.length === 0 ? (
            <p>{t("noSubmissions")}</p>
          ) : (
            <ul className="plain">
              {store.submissions.map((submission) => (
                <li key={submission.id}>
                  <strong>{submission.title}</strong>
                  <span>
                    {categoryLabel(submission.category)} · {conditionLabel(submission.condition)} · {ft(submission.dailyPrice, locale)} {t("perDayLong")}
                  </span>
                  <span>{submission.area}</span>
                </li>
              ))}
            </ul>
          )}
          <button className="btn ghost" onClick={() => go({ name: "submit" })}>
            {t("newSubmit")}
          </button>
        </div>
      </section>
    </div>
  )
}
