import type { FormEvent, ReactNode } from "react"
import { useStore } from "./store"
import type { View } from "./types"

export function Shell({
  view,
  go,
  children,
}: {
  view: View
  go: (view: View) => void
  children: ReactNode
}) {
  const { user, cart } = useStore()

  return (
    <div className="page">
      <a className="skip" href="#tartalom">
        Ugrás a tartalomra
      </a>
      <header className="top">
        <button className="brand" onClick={() => go({ name: "home" })}>
          <span className="brand-mark" aria-hidden="true">
            CT
          </span>
          <span>
            <strong>CUCC-TÁR</strong>
            <small>közösségi raktár</small>
          </span>
        </button>
        <nav className="top-nav" aria-label="Főmenü">
          <button
            className={view.name === "submit" ? "nav-link on" : "nav-link"}
            onClick={() => go({ name: "submit" })}
          >
            Beadok cuccot
          </button>
          <button
            className={view.name === "account" || view.name === "login" ? "nav-link on" : "nav-link"}
            onClick={() => go(user ? { name: "account" } : { name: "login" })}
          >
            {user ? user.name.split(" ")[0] : "Bejelentkezés"}
          </button>
          <button
            className={view.name === "cart" ? "cart-btn on" : "cart-btn"}
            onClick={() => go({ name: "cart" })}
          >
            Kosár
            <span className="count">{cart.length}</span>
          </button>
        </nav>
      </header>
      <main id="tartalom">{children}</main>
      <footer className="colophon">
        <p>CUCC-TÁR próba. Böngészés belépés nélkül. Pénzt nem vonunk, szerződést nem kötünk.</p>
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
    const form = new FormData(event.currentTarget)
    onValid(form)
  }
}
