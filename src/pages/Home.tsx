import { useMemo, useState } from "react"
import { ITEMS } from "../catalog"
import { CategoryMark, HorseshoeArt } from "../icons"
import { useStore } from "../store"
import { Field } from "../shell"
import { CATEGORIES, ft, type Category, type View } from "../types"

const STAFF = [
  {
    name: "Piri",
    role: "Polcfelirat",
    text: "A cetliket írja, és megmondja, ha egy fúrószár hiányzik a dobozból.",
  },
  {
    name: "Laci",
    role: "Átvétel",
    text: "Időpontra kiadja a cuccot, és megnézi, ugyanaz jött-e vissza.",
  },
  {
    name: "Nóri",
    role: "Beadás",
    text: "A megunt tárgyakat nézi át: ha használható, felkerül a polcra.",
  },
]

const FAQ = [
  {
    q: "Kell hozzá fiók?",
    a: "A polc, a keresés, a licit és a kosár belépés nélkül is kipróbálható. Fiók csak ahhoz kell, hogy lásd a saját foglalásaidat és a beadott tárgyaidat.",
  },
  {
    q: "Most levontok pénzt?",
    a: "Nem. A díj, a kaució és a licit itt szándékot mér. Éles fizetés, kifizetés és szerződés ebben a próbában nincs.",
  },
  {
    q: "Hogy működik a licit?",
    a: "Látod az aktuális tétet, és nagyobbat írhatsz a választott időtartamra. A tét ezen a gépen frissül. Valós idejű licitharc és értesítés nincs.",
  },
  {
    q: "Hol veszem át?",
    a: "A raktárban, egyeztetett időben. Futár és házhozszállítás nincs a próbában.",
  },
  {
    q: "Mi történik a kaucióval?",
    a: "A kaució a bérlőt védi a raktár felé, és a tárgy tulajdonosának nem bevétel. Most csak kiírjuk az összeget, nem zároljuk.",
  },
  {
    q: "Mennyibe kerül beadni?",
    a: "Az első 6 hónapban a polcdíj 0 Ft. Utána havi polcdíj, és csak a sikeres bérlés után jutalék. A számot a beadás oldalon ki tudod számolni.",
  },
]

export function HomePage({
  go,
  query,
  setQuery,
  category,
  setCategory,
}: {
  go: (view: View) => void
  query: string
  setQuery: (value: string) => void
  category: Category | "Mind"
  setCategory: (value: Category | "Mind") => void
}) {
  const store = useStore()
  const [wish, setWish] = useState("")
  const [wishNote, setWishNote] = useState("")
  const [contact, setContact] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ITEMS.filter((item) => {
      const inCategory = category === "Mind" || item.category === category
      const hay = `${item.name} ${item.blurb} ${item.description} ${item.category} ${item.owner}`.toLowerCase()
      return inCategory && (q === "" || hay.includes(q))
    })
  }, [query, category])

  const searching = query.trim() !== "" || category !== "Mind"
  const fresh = filtered.filter((item) => item.isNew)
  const popular = [...filtered].sort((a, b) => b.popularity - a.popularity).slice(0, 4)

  return (
    <div className="stack">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Ritkán kellő cucc, közös polcon</p>
          <h1>Béreld ki, ami kell. Add be, ami csak áll.</h1>
          <p className="lede">
            Szerszám, sport, kert, babaholmi, konyha, műszaki. Napi díj vagy a saját téted.
            Az első fél évben a beadás polcdíj nélkül áll nálunk.
          </p>
          <div className="facts">
            <p>
              <strong>0 Ft</strong>
              <span>belépés a böngészéshez</span>
            </p>
            <p>
              <strong>Fix vagy licit</strong>
              <span>te választod a díjat</span>
            </p>
            <p>
              <strong>6 hónap</strong>
              <span>raktárdíj nélkül, ha beadod</span>
            </p>
          </div>
          <button className="btn solid" onClick={() => go({ name: "submit" })}>
            Van otthon felesleges cuccod? Add be a raktárba!
          </button>
        </div>
        <HorseshoeArt />
      </section>

      <section className="finder" aria-label="Keresés">
        <label className="search">
          <span className="sr-only">Szabadszavas kereső</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Mit keresel? például fúró, sátor, projektor"
          />
        </label>
        <div className="filters" role="group" aria-label="Kategória">
          <button
            className={category === "Mind" ? "chip on" : "chip"}
            onClick={() => setCategory("Mind")}
            aria-pressed={category === "Mind"}
          >
            Minden
          </button>
          {CATEGORIES.map((item) => (
            <button
              key={item}
              className={category === item ? "chip on" : "chip"}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      {searching ? (
        <section>
          <header className="section-head">
            <h2>Találatok</h2>
            <p>{filtered.length} cucc a polcon</p>
          </header>
          {filtered.length === 0 ? (
            <EmptyShelf onWish={() => document.getElementById("kivansag")?.scrollIntoView()} />
          ) : (
            <div className="grid">
              {filtered.map((item) => (
                <ItemCard key={item.id} item={item} onOpen={() => go({ name: "item", id: item.id })} />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <section>
            <header className="section-head">
              <h2>Újdonságok</h2>
              <p>Most került a polcra</p>
            </header>
            <div className="grid">
              {fresh.map((item) => (
                <ItemCard key={item.id} item={item} onOpen={() => go({ name: "item", id: item.id })} />
              ))}
            </div>
          </section>
          <section>
            <header className="section-head">
              <h2>Legkeresettebbek</h2>
              <p>Ezekre kattintanak a legtöbben</p>
            </header>
            <div className="grid">
              {popular.map((item) => (
                <ItemCard key={item.id} item={item} onOpen={() => go({ name: "item", id: item.id })} />
              ))}
            </div>
          </section>
        </>
      )}

      <section className="band" id="raktarosok">
        <header className="section-head">
          <h2>Mi, a raktárosok</h2>
          <p>Három ember, egy polcrendszer, semmi futárszolgálat.</p>
        </header>
        <div className="staff">
          {STAFF.map((person) => (
            <article key={person.name} className="person">
              <span className="monogram" aria-hidden="true">
                {person.name.slice(0, 1)}
              </span>
              <h3>{person.name}</h3>
              <p className="role">{person.role}</p>
              <p>{person.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split" id="gyik">
        <div>
          <header className="section-head">
            <h2>Pofon egyszerű, de ne kímélj</h2>
            <p>Gyakori kérdések, röviden.</p>
          </header>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="paper-card" id="kapcsolat">
          <h2>Kapcsolat</h2>
          <p>Írj a raktárnak. Az üzenet ezen a gépen megmarad, levelet nem küldünk.</p>
          <form
            className="form"
            onSubmit={(event) => {
              event.preventDefault()
              const text = `${contact.trim()}: ${message.trim()}`
              store.addMessage(text)
              setContact("")
              setMessage("")
              setSent("Megkaptuk. Piri a cetlis táblára tűzi.")
            }}
          >
            <Field label="Neved">
              <input value={contact} onChange={(event) => setContact(event.target.value)} required />
            </Field>
            <Field label="Üzenet">
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={4}
                required
              />
            </Field>
            <button className="btn solid" type="submit">
              Elküldöm
            </button>
            {sent ? <p className="note ok">{sent}</p> : null}
          </form>
        </div>
      </section>

      <section className="paper-card wish" id="kivansag">
        <h2>Kívánságdoboz</h2>
        <p>Milyen cucc nincs fent, pedig kivennéd?</p>
        <form
          className="inline-form"
          onSubmit={(event) => {
            event.preventDefault()
            const text = wish.trim()
            if (!text) return
            store.addWish(text)
            setWish("")
            setWishNote("Bedobtuk a dobozba.")
          }}
        >
          <label className="sr-only" htmlFor="wish">
            Kívánság
          </label>
          <input
            id="wish"
            value={wish}
            onChange={(event) => setWish(event.target.value)}
            placeholder="például tapétagőzölő, karácsonyfatalp, varrógép"
          />
          <button className="btn solid" type="submit">
            Bedobom
          </button>
        </form>
        {wishNote ? <p className="note ok">{wishNote}</p> : null}
        {store.wishes.length > 0 ? (
          <ul className="wish-list">
            {store.wishes.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
      </section>
    </div>
  )
}

function ItemCard({
  item,
  onOpen,
}: {
  item: (typeof ITEMS)[number]
  onOpen: () => void
}) {
  const store = useStore()
  const bid = store.liveBid(item.id, item.currentBid)
  return (
    <article className={`card cat-${slug(item.category)}`}>
      <button className="card-hit" onClick={onOpen}>
        <div className="polaroid">
          <CategoryMark category={item.category} />
          <span className="stamp">{item.condition}</span>
        </div>
        <div className="card-body">
          <p className="kicker">{item.category}</p>
          <h3>{item.name}</h3>
          <p>{item.blurb}</p>
          <p className="price-row">
            <span className="tag">{ft(item.dailyPrice)} / nap</span>
            <span className="bid-mini">tét {ft(bid)}</span>
          </p>
        </div>
      </button>
    </article>
  )
}

function EmptyShelf({ onWish }: { onWish: () => void }) {
  return (
    <div className="empty">
      <p>Ilyen cucc most nincs a polcon.</p>
      <button className="btn ghost" onClick={onWish}>
        Írd be a kívánságdobozba
      </button>
    </div>
  )
}

function slug(category: Category) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}
