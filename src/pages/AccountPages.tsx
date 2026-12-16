import { useState } from "react"
import { useStore } from "../store"
import { Field } from "../shell"
import { ft, type View } from "../types"

export function LoginPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  const [name, setName] = useState(store.user?.name ?? "")
  const [email, setEmail] = useState(store.user?.email ?? "")

  return (
    <section className="paper-card narrow">
      <p className="eyebrow">Próba belépés</p>
      <h1>Fiók, jelszó nélkül</h1>
      <p className="lede">
        A név és az email ezen a böngészőn megmarad. Arra kell, hogy lásd a foglalási szándékaidat és
        a beadott cuccaidat. A polc enélkül is járható.
      </p>
      <form
        className="form"
        onSubmit={(event) => {
          event.preventDefault()
          store.login({ name: name.trim(), email: email.trim() })
          go({ name: "account" })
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
        <button className="btn solid wide" type="submit">
          Belépek
        </button>
      </form>
    </section>
  )
}

export function AccountPage({ go }: { go: (view: View) => void }) {
  const store = useStore()
  if (!store.user) {
    return (
      <section className="empty">
        <h1>A fiók belépés után nyílik</h1>
        <p>A böngészéshez nem kell. A saját kéréseidhez igen.</p>
        <button className="btn solid" onClick={() => go({ name: "login" })}>
          Belépek
        </button>
      </section>
    )
  }

  return (
    <div className="stack">
      <header className="page-intro">
        <p className="eyebrow">Fiók</p>
        <h1>{store.user.name}</h1>
        <p className="lede">{store.user.email}</p>
        <button className="btn ghost" onClick={() => store.logout()}>
          Kilépek
        </button>
      </header>
      <section className="split">
        <div className="paper-card">
          <h2>Foglalási szándékok</h2>
          {store.reservations.length === 0 ? (
            <p>Még nincs kérésed. A kosárból tudsz küldeni.</p>
          ) : (
            <ul className="plain">
              {store.reservations.map((reservation) => (
                <li key={reservation.id}>
                  <strong>{reservation.contactName}</strong>
                  <span>
                    {new Date(reservation.createdAt).toLocaleString("hu-HU")} · {reservation.phone}
                  </span>
                  <span>
                    {reservation.lines
                      .map((line) => `${line.name} (${ft(line.amount)})`)
                      .join(", ")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="paper-card">
          <h2>Beadott cuccok</h2>
          {store.submissions.length === 0 ? (
            <p>Még nem adtál be tárgyat.</p>
          ) : (
            <ul className="plain">
              {store.submissions.map((submission) => (
                <li key={submission.id}>
                  <strong>{submission.title}</strong>
                  <span>
                    {submission.category} · {submission.condition} · {ft(submission.dailyPrice)} / nap
                  </span>
                  <span>{submission.area}</span>
                </li>
              ))}
            </ul>
          )}
          <button className="btn ghost" onClick={() => go({ name: "submit" })}>
            Új beadás
          </button>
        </div>
      </section>
    </div>
  )
}
