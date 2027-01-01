import { useEffect, useState } from "react"
import { AccountPage, LoginPage } from "./pages/AccountPages"
import { CartPage } from "./pages/CartPage"
import { HomePage } from "./pages/Home"
import { ItemPage } from "./pages/ItemPage"
import { SubmitPage } from "./pages/SubmitPage"
import { Shell } from "./shell"
import { trackPageView } from "./analytics"
import { parseHash, toHash, type Category, type View } from "./types"

export function App() {
  const [view, setView] = useState<View>(() => parseHash(window.location.hash))
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<Category | "Mind">("Mind")

  useEffect(() => {
    const onHash = () => {
      setView(parseHash(window.location.hash))
      window.scrollTo(0, 0)
      trackPageView()
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  const go = (next: View) => {
    const hash = toHash(next)
    if (`#${window.location.hash.replace(/^#/, "")}` === hash || window.location.hash === hash) {
      setView(next)
      window.scrollTo(0, 0)
      return
    }
    window.location.hash = hash
  }

  return (
    <Shell view={view} go={go}>
      {view.name === "home" && (
        <HomePage
          go={go}
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
        />
      )}
      {view.name === "item" && <ItemPage id={view.id} go={go} />}
      {view.name === "cart" && <CartPage go={go} />}
      {view.name === "submit" && <SubmitPage />}
      {view.name === "login" && <LoginPage go={go} />}
      {view.name === "account" && <AccountPage go={go} />}
    </Shell>
  )
}
