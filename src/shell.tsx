import { useState, type FormEvent, type ReactNode } from "react"
import { useStore } from "./store"
import type { View } from "./types"

const NAV = [
  { id: "katalogus", label: "Turkáló Katalógus" },
  { id: "hogyan", label: "Hogyan működik?" },
  { id: "beadas", label: "Add be a cuccod!" },
  { id: "arazas", label: "Árazás" },
  { id: "rolunk", label: "Rólunk" },
  { id: "gyik", label: "GYIK" },
  { id: "kapcsolat", label: "Kapcsolat" },
]

export function Shell({
  view,
  go,
  children,
}: {
  view: View
  go: (view: View) => void
  children: ReactNode
}) {
  const store = useStore()
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState("")

  const jump = (id: string) => {
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    if (view.name !== "home") {
      go({ name: "home" })
      window.setTimeout(scroll, 80)
      return
    }
    scroll()
  }

  return (
    <div className="site">
      <a className="skip" href="#tartalom">
        Ugrás a tartalomra
      </a>
      <div className="announce">
        <span className="pill yellow">Új koncepció</span>
        <p>Ne vedd meg, ha csak egyszer kell! Turkálj a használt kincsek között Budapest első Tárgykönyvtárában.</p>
      </div>
      <header className="top">
        <button className="brand" onClick={() => go({ name: "home" })}>
          <span className="brand-mark" aria-hidden="true">
            <HangerIcon />
          </span>
          <span>
            <strong>
              CUCC-TÁR <em>BETA</em>
            </strong>
            <small>Tárgykönyvtár & Turkáló</small>
          </span>
        </button>
        <nav className="top-nav" aria-label="Főmenü">
          {NAV.map((item) => (
            <button key={item.id} className="nav-link" onClick={() => jump(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="top-actions">
          <button className="icon-btn" onClick={() => go({ name: "cart" })} aria-label={`Kosár, ${store.cart.length} tétel`}>
            <BagIcon />
            {store.cart.length > 0 ? <span className="count">{store.cart.length}</span> : null}
          </button>
          <button
            className="btn green"
            onClick={() => go(store.user ? { name: "account" } : { name: "login" })}
          >
            {store.user ? store.user.name.split(" ")[0] : "Belépés"}
          </button>
        </div>
      </header>
      <main id="tartalom">{children}</main>
      <footer className="site-footer" id="kapcsolat">
        <div className="footer-grid">
          <div>
            <button className="brand light" onClick={() => go({ name: "home" })}>
              <span className="brand-mark" aria-hidden="true">
                <HangerIcon />
              </span>
              <span>
                <strong>CUCC-TÁR</strong>
                <small>Tárgykönyvtár & Turkáló</small>
              </span>
            </button>
            <p>
              A hely, ahol a használt eszközök új életre kelnek, a te lakásodban pedig végre marad hely.
              Átvétel a raktárban, egyeztetett időben.
            </p>
            <div className="pickup">
              <strong>Raktár – Turkáló átvételi pont</strong>
              <span>Budapest. Pontos címet a foglalás után egyeztetünk.</span>
              <span>Nyitvatartás: H–P 10:00–19:00, Szo 09:00–14:00</span>
            </div>
          </div>
          <div>
            <h2>Polcok & Linkek</h2>
            <button className="footer-link" onClick={() => jump("katalogus")}>Bérelhető eszközök</button>
            <button className="footer-link" onClick={() => go({ name: "submit" })}>Add be a cuccod (6 hó ingyen)</button>
            <button className="footer-link" onClick={() => jump("arazas")}>Árazás & Hétvégi csomag</button>
            <button className="footer-link" onClick={() => jump("rolunk")}>Mi, a raktárosok</button>
            <button className="footer-link" onClick={() => jump("gyik")}>Gyakori kérdések</button>
          </div>
          <form
            className="footer-form"
            onSubmit={(event) => {
              event.preventDefault()
              store.addMessage(`${email.trim()}: ${message.trim()}`)
              setEmail("")
              setMessage("")
              setSent("Megkaptuk. A raktárosok a cetlis táblára tűzik.")
            }}
          >
            <h2>Írj a raktárosoknak!</h2>
            <label>
              <span className="sr-only">E-mail címed</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="E-mail címed"
                required
              />
            </label>
            <label>
              <span className="sr-only">Üzenet</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Kérdésed van egy tárggyal kapcsolatban, vagy csak köszönnél?"
                rows={4}
                required
              />
            </label>
            <button className="btn yellow" type="submit">
              Üzenet küldése
            </button>
            {sent ? <p className="note ok">{sent}</p> : null}
          </form>
        </div>
        <p className="footer-base">© 2026 CUCC-TÁR. Böngészés belépés nélkül. Pénzt nem vonunk, szerződést nem kötünk.</p>
      </footer>
    </div>
  )
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {hint ? <small>{hint}</small> : null}
    </label>
  )
}

export function useForm(onValid: (form: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onValid(new FormData(event.currentTarget))
  }
}

function HangerIcon() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
      <path
        d="M16 7.5a2.2 2.2 0 1 1 1.6 3.7L16 13l-9.5 6.2c-.8.5-.4 1.8.6 1.8h17.8c1 0 1.4-1.3.6-1.8L16 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BagIcon() {
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
      <path d="M8 12h16l-1.2 13H9.2L8 12Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 12V10a4 4 0 0 1 8 0v2" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
