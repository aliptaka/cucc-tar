import { useMemo, useState } from "react"
import { ITEMS } from "../catalog"
import { CategoryMark } from "../icons"
import { useStore } from "../store"
import { CATEGORIES, COMMISSION, SHELF_FEE, ft, type Category, type Condition, type View } from "../types"

const STEPS = [
  {
    n: "1",
    title: "Kinézed a katalógusból",
    text: "Írd be a keresőbe, mire van szükséged — akár egy ipari gofrisütőre, akár egy közepes lovagi sisakra.",
  },
  {
    n: "2",
    title: "Lefoglalod & átveszed",
    text: "Kiválasztod, hány napra kell, és beugrasz érte a raktárba. Futár nincs a próbában.",
  },
  {
    n: "3",
    title: "Használod, élvezed",
    text: "Megcsinálod a polcot, megütöd a 40 gofrit, megünneplitek a szülinapot — nem kell a szekrényben kerülgetni utána.",
  },
  {
    n: "4",
    title: "Visszahozod, mi tisztítjuk",
    text: "Visszahozod a turkálóba, mi átnézzük, letisztítjuk, és már várja is a következő szomszédot!",
  },
]

const FAQ = [
  {
    q: "Tényleg minden használt nálatok? Nem gagyi?",
    a: "Használt, de használható. Minden tárgynál kiírjuk az állapotot: Kiváló, Jó, vagy Használt, de bírja.",
  },
  {
    q: "Mi történik, ha véletlenül eltöröm vagy elromlik használat közben?",
    a: "A kauciót most csak kiírjuk, nem zároljuk. Éles elszámolás ebben a próbában nincs. Szólj a raktárosoknak, és megnézzük a tárgyat.",
  },
  {
    q: "Hogyan működik pontosan a közösségi cucc-beadás és a 6 hónapos raktárdíj?",
    a: "Az első 6 hónapban a polcdíj 0 Ft. Utána havi polcdíj, és jutalék csak akkor, ha valaki ki is viszi a tárgyat.",
  },
  {
    q: "Tényleg van lópatkó a készletben?",
    a: "Most fúró, sátor, babakocsi, projektor és társaik vannak a polcon. Ha hiányzik valami, dobd be a kívánságdobozba.",
  },
  {
    q: "Kell kauciót fizetni?",
    a: "A kaució a tárgy mellett van kiírva. Most nem vonunk le pénzt, és a kaució nem a beadó bevétele.",
  },
]

const WISHES = ["Kárpittisztító", "Felfújható kajak", "Overlock varrógép"]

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
  const [shelf, setShelf] = useState<"mind" | "uj" | "nepszeru">("mind")
  const [wish, setWish] = useState("")
  const [wishNote, setWishNote] = useState("")
  const [rents, setRents] = useState(4)
  const [daily, setDaily] = useState(2500)
  const [dropName, setDropName] = useState("")
  const [dropCategory, setDropCategory] = useState<Category>("Szerszám")
  const [dropNote, setDropNote] = useState("")
  const [dropMail, setDropMail] = useState("")
  const [dropDone, setDropDone] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = ITEMS.filter((item) => {
      const inCategory = category === "Mind" || item.category === category
      const hay = `${item.name} ${item.blurb} ${item.description} ${item.category} ${item.owner}`.toLowerCase()
      const inShelf = shelf === "mind" || (shelf === "uj" ? item.isNew : item.popularity >= 84)
      return inCategory && inShelf && (q === "" || hay.includes(q))
    })
    if (shelf === "nepszeru") return [...list].sort((a, b) => b.popularity - a.popularity)
    return list
  }, [query, category, shelf])

  const estimate = Math.round(rents * daily * (1 - COMMISSION))

  return (
    <div className="home">
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="pill cream">Turkálj & bérelj, ami csak tetszik!</p>
          <h1>
            Minek vennéd meg, ha <span>kiturkálhatod</span> pár napra?
          </h1>
          <p className="lede">
            Üdv a CUCC-TÁR-ban! Nálunk minden tárgy másodkézből, tesztelve és letisztítva várja a következő
            bevetést. A fúrókalapácstól a gofrisütőn át a tetoboxig bármit kikölcsönözhetsz — csak arra a pár
            napra, amíg tényleg szükséged van rá.
          </p>
          <div className="hero-actions">
            <button className="btn coral" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              Irány turkálni a polcokon!
            </button>
            <button className="btn ghost" onClick={() => go({ name: "submit" })}>
              Van felesleges cuccom
            </button>
          </div>
          <ul className="checks">
            <li>Használt, de átnézett tárgyak</li>
            <li>Nincs felesleges lom otthon</li>
            <li>Böngészés belépés nélkül</li>
          </ul>
        </div>
        <aside className="story-card">
          <div className="story-top">
            <p>Így működik a gyakorlatban (példa #402):</p>
            <span className="pill">Kategória: Furcsaságok</span>
          </div>
          <div className="story-steps">
            <article>
              <span className="num coral">1</span>
              <div className="story-art">⌁</div>
              <strong>Kiturkálod a kincset</strong>
              <small>„Nézd, egy eredeti kovácsolt lópatkó!”</small>
            </article>
            <article>
              <span className="num green">2</span>
              <div className="story-art face">☺</div>
              <strong>Kibérled pár napra</strong>
              <small>Kikölcsönözve. Nem kell saját kovács!</small>
            </article>
            <article className="story-win">
              <span className="num yellow">3</span>
              <div className="story-art">♞</div>
              <strong>Boldog ló, boldog gazdi!</strong>
              <small>Aztán ha nem kell, visszahozod.</small>
            </article>
          </div>
          <p className="story-badge">„Akár még ilyet is találhatsz nálunk!”</p>
        </aside>
      </section>

      <section className="how" id="hogyan">
        <div className="wrap">
          <p className="pill">Semmi felesleges tulajdonlás</p>
          <h2>Hogyan működik a Cucc-Turkáló?</h2>
          <p className="center-lede">Minden eszközünk használtan került be — hiszen az első bérbeadás után már amúgy is az lenne. Így olcsóbb, fenntarthatóbb és sokkal lazább!</p>
          <div className="how-grid">
            {STEPS.map((step) => (
              <article key={step.n} className="how-card">
                <span className={`num n${step.n}`}>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog wrap" id="katalogus">
        <div className="catalog-head">
          <div>
            <p className="pill coral">Élő készlet</p>
            <h2>Turkálj a polcainkon!</h2>
            <p>Keress szóra, vagy szűrj kategóriára. A korall címke a frissen érkezett cuccokat jelzi.</p>
          </div>
          <p className="stock">
            Polcon lévő találatok
            <strong>{filtered.length} tárgy</strong>
          </p>
        </div>
        <div className="finder">
          <label className="search">
            <span className="sr-only">Szabadszavas kereső</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Mit keresel? Pl. fúró, sátor, gofrisütő, babakocsi, projektor..."
            />
          </label>
          <div className="shelf-toggles">
            <button className={shelf === "uj" ? "chip on" : "chip"} onClick={() => setShelf(shelf === "uj" ? "mind" : "uj")}>
              Újdonságok
            </button>
            <button
              className={shelf === "nepszeru" ? "chip on" : "chip"}
              onClick={() => setShelf(shelf === "nepszeru" ? "mind" : "nepszeru")}
            >
              Legkeresettebbek
            </button>
          </div>
          <p className="filter-label">Kategóriák:</p>
          <div className="filters" role="group" aria-label="Kategória">
            <button className={category === "Mind" ? "chip dark" : "chip"} onClick={() => setCategory("Mind")}>
              Összes
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item}
                className={category === item ? "chip dark" : "chip"}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <p>Ilyen cucc most nincs a polcon.</p>
            <button className="btn ghost" onClick={() => document.getElementById("kivansag")?.scrollIntoView({ behavior: "smooth" })}>
              Írd be a kívánságdobozba
            </button>
          </div>
        ) : (
          <div className="grid">
            {filtered.map((item) => (
              <ItemCard key={item.id} item={item} onOpen={() => go({ name: "item", id: item.id })} />
            ))}
          </div>
        )}
      </section>

      <section className="drop" id="beadas">
        <div className="wrap drop-grid">
          <div>
            <p className="pill yellow">Közösségi raktár modell</p>
            <h2>Van otthon egy jó cuccod, amit nem akarsz eladni, de csak a port fogja?</h2>
            <p>
              Hozd be a CUCC-TÁR-ba! Mi átnézzük, és a polcra tesszük. Az első 6 hónapban nincs raktárdíj.
              Sikeres bérlés után jutalékot kapsz, a tulajdonjog pedig a tiéd marad.
            </p>
            <div className="rule-pair">
              <article>
                <span className="pill green">1–6. hónap</span>
                <h3>0 Ft raktárdíj</h3>
                <p>Fél évig ingyen tároljuk. Ha nincs bérlés, költséged sincs.</p>
              </article>
              <article className="sand">
                <span className="pill coral">7. hónaptól</span>
                <h3>Jelképes polcdíj</h3>
                <p>
                  {ft(SHELF_FEE)} / hó, plusz a sikeres bérleti díj {Math.round(COMMISSION * 100)}%-a. A kaució nem a te bevételed.
                </p>
              </article>
            </div>
            <div className="estimator">
              <p>Gyors bevétel-becslő</p>
              <label>
                Havi bérbeadások száma: {rents} alkalom
                <input type="range" min="1" max="12" value={rents} onChange={(event) => setRents(Number(event.target.value))} />
              </label>
              <label>
                Átlagos bérleti díj / alkalom: {ft(daily)}
                <input type="range" min="500" max="8000" step="100" value={daily} onChange={(event) => setDaily(Number(event.target.value))} />
              </label>
              <p className="estimate">
                A te részed a jutalék után: <strong>{ft(estimate)} / hó</strong>
              </p>
            </div>
          </div>
          <form
            className="drop-form"
            onSubmit={(event) => {
              event.preventDefault()
              store.submitItem({
                title: dropName.trim(),
                category: dropCategory,
                condition: "Jó" as Condition,
                description: dropNote.trim() || "A nyitóoldalról beadva.",
                dailyPrice: daily,
                area: dropMail.trim(),
              })
              setDropDone("Megvan. Nóri átnézi, mielőtt a polcra kerül.")
              setDropName("")
              setDropNote("")
              setDropMail("")
            }}
          >
            <h3>Beadnám a cuccom!</h3>
            <p>Előzetes állapotfelmérés és regisztráció</p>
            <label>
              Mi a tárgy neve?
              <input value={dropName} onChange={(event) => setDropName(event.target.value)} placeholder="Pl. ütvefúró vagy gofrisütő" required />
            </label>
            <label>
              Állapot / kategória
              <select value={dropCategory} onChange={(event) => setDropCategory(event.target.value as Category)}>
                {CATEGORIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label>
              Röviden, milyen állapotban van?
              <input value={dropNote} onChange={(event) => setDropNote(event.target.value)} placeholder="Kicsi, közepes, vagy „még bírja”" />
            </label>
            <label>
              E-mail címed
              <input type="email" value={dropMail} onChange={(event) => setDropMail(event.target.value)} placeholder="kovacs.bela@email.hu" required />
            </label>
            <button className="btn coral wide" type="submit">
              Küldöm a raktárosoknak
            </button>
            {dropDone ? <p className="note ok">{dropDone}</p> : null}
          </form>
        </div>
      </section>

      <section className="pricing wrap" id="arazas">
        <p className="pill">Nincs apróbetű</p>
        <h2>Árazás, ahogy egy turkálóban illik</h2>
        <p className="center-lede">Csak azért fizetsz, amit és ameddig használsz. Hosszabb bérlésnél a napi díj kedvezőbb.</p>
        <div className="price-grid">
          <article className="price-card">
            <p className="pill">1–2 napra</p>
            <h3>Alkalmi Turkáló</h3>
            <p>Ha csak egy gyors fúrásra, egy bulira vagy egy vasárnapi gofrizásra kell valami.</p>
            <p className="price-box">
              Napi bérleti díjak
              <strong>1 200 – 4 500 Ft / nap</strong>
            </p>
            <ul>
              <li>Azonnali foglalási szándék</li>
              <li>Állapot kiírva a tárgyon</li>
              <li>Kaució csak tájékoztató</li>
            </ul>
            <button className="btn ghost wide" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              Böngészem a napi árakat
            </button>
          </article>
          <article className="price-card featured">
            <span className="ribbon">Legnépszerűbb</span>
            <p className="pill">3–7 napra</p>
            <h3>Hétvégi & Heti Csomag</h3>
            <p>Nyaraláshoz, lakásfelújításhoz, kerti munkához vagy babaholmi kipróbálásához.</p>
            <p className="price-box">
              Hétvégi díj
              <strong>a napi díjnál kedvezőbb</strong>
            </p>
            <ul>
              <li>Hétvégi csomag a tárgy oldalán</li>
              <li>1 hét: a napi díj hatszorosa</li>
              <li>Fix díj vagy saját licit</li>
            </ul>
            <button className="btn coral wide" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              Irány a hétvégi kincsekhez
            </button>
          </article>
          <article className="price-card">
            <p className="pill green">Bérbeadóknak</p>
            <h3>Közösségi Partner</h3>
            <p>Add be a saját tárgyad, mi pedig kiadjuk helyetted a közösségnek.</p>
            <p className="price-box">
              Raktárdíj az első 6 hónapban
              <strong>0 Ft + {Math.round((1 - COMMISSION) * 100)}% részesedés</strong>
            </p>
            <ul>
              <li>1–6. hónap: teljesen ingyen tároljuk</li>
              <li>{Math.round(COMMISSION * 100)}% jutalék csak sikeres bérlés után</li>
              <li>7. hónaptól {ft(SHELF_FEE)}/hó polcdíj</li>
            </ul>
            <button className="btn green wide" onClick={() => go({ name: "submit" })}>
              Beadom a saját cuccom
            </button>
          </article>
        </div>
      </section>

      <section className="about wrap" id="rolunk">
        <div className="about-art" aria-hidden="true">
          <div className="shelf-line" />
          <div className="shelf-line" />
          <div className="about-people">
            <span>☺</span>
            <span>☺</span>
          </div>
          <p>„Minden csavarhúzónak és díszkőgombnak jár egy második esély!”</p>
        </div>
        <div>
          <p className="pill">Rólunk</p>
          <h2>Mi, a lelkes gyűjtögetők és raktárosok</h2>
          <p>
            Az egész úgy indult, hogy egyikünknek kellett egy ütvefúró két lyukhoz, a másikunknak egy
            csokiszökőkút egy lánybúcsúhoz, a harmadikunk meg hetekig kerülgette a tetoboxot az előszobában.
          </p>
          <p>
            A CUCC-TÁR egy barátságos turkáló: ahol nem megvenni kell a használt kincseket, hanem csak
            kikölcsönözni. Minden tárgyat használtan szerzünk be, és a bolti új cucc is használt lesz az első
            perc után.
          </p>
          <div className="stats">
            <p>
              <strong>{ITEMS.length}</strong>
              tárgy a polcon
            </p>
            <p>
              <strong>0 Ft</strong>
              a böngészéshez
            </p>
            <p>
              <strong>6 hó</strong>
              raktárdíj nélkül
            </p>
          </div>
        </div>
      </section>

      <section className="wish-band" id="kivansag">
        <div className="wrap wish-card">
          <div>
            <p className="pill coral">Közösségi kívánságdoboz</p>
            <h2>Hiányolsz valamit a polcokról?</h2>
            <p>Épp most építjük a készletet! Írd meg, mit bérelnél ki szívesen a környékeden.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const text = wish.trim()
              if (!text) return
              store.addWish(text)
              setWish("")
              setWishNote("Bedobtuk a dobozba.")
            }}
          >
            <label className="sr-only" htmlFor="wish">Kívánság</label>
            <input
              id="wish"
              value={wish}
              onChange={(event) => setWish(event.target.value)}
              placeholder="Pl. kárpittisztító gép, SUP deszka, varrógép..."
            />
            <button className="btn green wide" type="submit">
              Dobd be a kívánságdobozba!
            </button>
            <div className="wish-chips">
              {WISHES.map((item) => (
                <button key={item} type="button" className="chip" onClick={() => setWish(item)}>
                  {item}
                </button>
              ))}
            </div>
            {wishNote ? <p className="note ok">{wishNote}</p> : null}
          </form>
        </div>
      </section>

      <section className="faq-block wrap" id="gyik">
        <p className="pill">GY.I.K.</p>
        <h2>Pofon egyszerű, de ne kímélj!</h2>
        <p className="center-lede">Minden kérdés, ami felmerülhet benned egy használt tárgy bérbeadó turkálójával kapcsolatban.</p>
        <div className="faq">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>
                {item.q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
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
  return (
    <article className="card">
      <button className="card-hit" onClick={onOpen}>
        <div className="card-top">
          {item.popularity >= 90 ? <span className="pill yellow">Legkeresettebb</span> : null}
          {item.isNew ? <span className="pill coral">Újdonság</span> : null}
          <span className="pill">{item.condition}</span>
        </div>
        <div className={`card-art cat-${slug(item.category)}`}>
          <CategoryMark category={item.category} />
          <span className="price-tag">{ft(item.dailyPrice)}/nap</span>
        </div>
        <div className="card-body">
          <p className="kicker">{item.category}</p>
          <h3>{item.name}</h3>
          <p>{item.blurb}</p>
        </div>
      </button>
    </article>
  )
}

function slug(category: Category) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}
