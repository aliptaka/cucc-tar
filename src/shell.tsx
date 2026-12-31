import { useEffect, useState, type FormEvent, type ReactNode } from "react"
import { useLang, type Msg } from "./i18n"
import { useStore } from "./store"
import type { View } from "./types"

const NAV: { id: string; key: Msg }[] = [
  { id: "katalogus", key: "navCatalog" },
  { id: "hogyan", key: "navHow" },
  { id: "beadas", key: "navSubmit" },
  { id: "arazas", key: "navPricing" },
  { id: "rolunk", key: "navAbout" },
  { id: "gyik", key: "navFaq" },
  { id: "kapcsolat", key: "navContact" },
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
  const { t, lang, setLang } = useLang()
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const [headerHidden, setHeaderHidden] = useState(false)

  const jump = (id: string) => {
    setMenuOpen(false)
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    if (view.name !== "home") {
      go({ name: "home" })
      window.setTimeout(scroll, 80)
      return
    }
    scroll()
  }

  useEffect(() => {
    setMenuOpen(false)
    setHeaderHidden(false)
  }, [view.name])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [menuOpen])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (menuOpen || y < 24) {
        setHeaderHidden(false)
        last = y
        return
      }
      if (y > last + 8) setHeaderHidden(true)
      else if (y < last - 8) setHeaderHidden(false)
      last = y
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [menuOpen])

  const loginLabel = store.user ? store.user.name.split(" ")[0] : t("login")

  return (
    <div className="site">
      <a className="skip" href="#tartalom">
        {t("skip")}
      </a>
      <header className={`top${headerHidden ? " top-hidden" : ""}`}>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? t("menuClose") : t("menuOpen")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <button className="brand" onClick={() => go({ name: "home" })}>
          <span className="brand-mark" aria-hidden="true">
            <HangerIcon />
          </span>
          <span>
            <strong>
              CUCC-TÁR <em>BETA</em>
            </strong>
            <small>{t("brandSub")}</small>
          </span>
        </button>
        <nav className="top-nav" aria-label={t("mainNav")}>
          {NAV.map((item) => (
            <button key={item.id} className="nav-link" onClick={() => jump(item.id)}>
              {t(item.key)}
            </button>
          ))}
        </nav>
        <div className="lang-switch" role="group" aria-label={t("langAria")}>
          <button type="button" className={lang === "hu" ? "on" : ""} onClick={() => setLang("hu")}>
            HU
          </button>
          <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
            EN
          </button>
        </div>
        <div className="top-actions">
          <button className="icon-btn" onClick={() => go({ name: "cart" })} aria-label={t("cartAria", { n: store.cart.length })}>
            <BagIcon />
            {store.cart.length > 0 ? <span className="count">{store.cart.length}</span> : null}
          </button>
          <button
            className="btn green"
            onClick={() => go(store.user ? { name: "account" } : { name: "login" })}
          >
            {loginLabel}
          </button>
        </div>
      </header>
      {menuOpen ? (
        <div className="menu-pop" id="mobile-menu" role="dialog" aria-modal="true" aria-label={t("mainNav")}>
          <button className="menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label={t("menuClose")}>
            ×
          </button>
          <nav className="menu-pop-nav" aria-label={t("mainNav")}>
            {NAV.map((item) => (
              <button key={item.id} className="menu-pop-link" onClick={() => jump(item.id)}>
                {t(item.key)}
              </button>
            ))}
            <button
              className="menu-pop-link"
              onClick={() => {
                setMenuOpen(false)
                go({ name: "cart" })
              }}
            >
              {t("cartAria", { n: store.cart.length })}
            </button>
          </nav>
        </div>
      ) : null}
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
                <small>{t("brandSub")}</small>
              </span>
            </button>
            <p>{t("footerLead")}</p>
            <div className="pickup">
              <strong>{t("pickupTitle")}</strong>
              <span>{t("pickupPlace")}</span>
              <span>{t("pickupHours")}</span>
            </div>
          </div>
          <div>
            <h2>{t("footerLinks")}</h2>
            <button className="footer-link" onClick={() => jump("katalogus")}>{t("footerRent")}</button>
            <button className="footer-link" onClick={() => go({ name: "submit" })}>{t("footerSubmit")}</button>
            <button className="footer-link" onClick={() => jump("arazas")}>{t("footerPricing")}</button>
            <button className="footer-link" onClick={() => jump("rolunk")}>{t("footerAbout")}</button>
            <button className="footer-link" onClick={() => jump("gyik")}>{t("footerFaq")}</button>
          </div>
          <form
            className="footer-form"
            onSubmit={(event) => {
              event.preventDefault()
              store.addMessage(`${email.trim()}: ${message.trim()}`)
              setEmail("")
              setMessage("")
              setSent(t("messageSent"))
            }}
          >
            <h2>{t("footerWrite")}</h2>
            <label>
              <span className="sr-only">{t("emailPlaceholder")}</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t("emailPlaceholder")}
                required
              />
            </label>
            <label>
              <span className="sr-only">{t("messagePlaceholder")}</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder={t("messagePlaceholder")}
                rows={4}
                required
              />
            </label>
            <button className="btn yellow" type="submit">
              {t("sendMessage")}
            </button>
            {sent ? <p className="note ok">{sent}</p> : null}
          </form>
        </div>
        <p className="footer-base">{t("footerBase")}</p>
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
