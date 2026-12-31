import { useEffect, useMemo, useRef, useState } from "react"
import { ITEMS } from "../catalog"
import { HappyHorseArt, HorseshoeFindArt, RenterArt, WarehouseArt } from "../drawings"
import { CategoryMark } from "../icons"
import { useLang } from "../i18n"
import { useStore } from "../store"
import { CATEGORIES, COMMISSION, SHELF_FEE, ft, type Category, type Condition, type View } from "../types"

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
  const { t, locale, categoryLabel, conditionLabel, itemCopy } = useLang()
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
  const [visibleCount, setVisibleCount] = useState(6)
  const mobileCatalog = useMobileCatalog()
  const storySlide = useAutoSlide(mobileCatalog)
  const howSlide = useAutoSlide(mobileCatalog)

  const steps = [
    { n: "1", title: t("step1Title"), text: t("step1Text") },
    { n: "2", title: t("step2Title"), text: t("step2Text") },
    { n: "3", title: t("step3Title"), text: t("step3Text") },
    { n: "4", title: t("step4Title"), text: t("step4Text") },
  ]
  const faq = [
    { q: t("faq1q"), a: t("faq1a") },
    { q: t("faq2q"), a: t("faq2a") },
    { q: t("faq3q"), a: t("faq3a") },
    { q: t("faq4q"), a: t("faq4a") },
    { q: t("faq5q"), a: t("faq5a") },
    { q: t("faq6q"), a: t("faq6a") },
  ]
  const wishes = [t("wish1"), t("wish2"), t("wish3")]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = ITEMS.filter((item) => {
      const copy = itemCopy(item)
      const inCategory = category === "Mind" || item.category === category
      const hay = `${copy.name} ${copy.blurb} ${copy.description} ${categoryLabel(item.category)} ${item.owner} ${item.name} ${item.blurb}`.toLowerCase()
      const inShelf = shelf === "mind" || (shelf === "uj" ? item.isNew : item.popularity >= 84)
      return inCategory && inShelf && (q === "" || hay.includes(q))
    })
    if (shelf === "nepszeru") return [...list].sort((a, b) => b.popularity - a.popularity)
    return list
  }, [query, category, shelf, itemCopy, categoryLabel])

  useEffect(() => {
    setVisibleCount(6)
  }, [query, category, shelf])

  const shown = mobileCatalog ? filtered.slice(0, visibleCount) : filtered

  const estimate = Math.round(rents * daily * (1 - COMMISSION))

  return (
    <div className="home">
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="pill cream">{t("heroPill")}</p>
          <h1>
            {t("heroTitleBefore")}
            <span>{t("heroTitleAccent")}</span>
            {t("heroTitleAfter")}
          </h1>
          <p className="lede">{t("heroLede")}</p>
          <div className="hero-actions">
            <button className="btn coral" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              {t("heroBrowse")}
            </button>
            <button className="btn ghost" onClick={() => go({ name: "submit" })}>
              {t("heroSubmit")}
            </button>
          </div>
          <ul className="checks">
            <li>{t("checkUsed")}</li>
            <li>{t("checkSpace")}</li>
            <li>{t("checkBrowse")}</li>
          </ul>
        </div>
        <aside className="story-card">
          <div className="story-top">
            <p>{t("storyIntro")}</p>
            <span className="pill">{t("storyCat")}</span>
          </div>
          <div className="slide-block">
            <div className="story-steps" ref={storySlide.ref}>
              <article>
                <span className="num coral">1</span>
                <HorseshoeFindArt />
                <strong>{t("story1Title")}</strong>
                <small>{t("story1Text")}</small>
              </article>
              <article>
                <span className="num green">2</span>
                <RenterArt />
                <strong>{t("story2Title")}</strong>
                <small>{t("story2Text")}</small>
              </article>
              <article className="story-win">
                <span className="num yellow">3</span>
                <HappyHorseArt />
                <strong>{t("story3Title")}</strong>
                <small>{t("story3Text")}</small>
              </article>
            </div>
            {mobileCatalog ? (
              <SlideNav
                prevLabel={t("slidePrev")}
                nextLabel={t("slideNext")}
                onPrev={() => jumpSlide(storySlide.ref.current, -1, storySlide.pause)}
                onNext={() => jumpSlide(storySlide.ref.current, 1, storySlide.pause)}
              />
            ) : null}
          </div>
          <p className="story-badge">{t("storyBadge")}</p>
        </aside>
      </section>

      <section className="how" id="hogyan">
        <div className="wrap">
          <p className="pill">{t("howPill")}</p>
          <h2>{t("howTitle")}</h2>
          <p className="center-lede">{t("howLede")}</p>
          <div className="slide-block">
            <div className="how-grid" ref={howSlide.ref}>
              {steps.map((step) => (
                <article key={step.n} className="how-card">
                  <span className={`num n${step.n}`}>{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
            {mobileCatalog ? (
              <SlideNav
                prevLabel={t("slidePrev")}
                nextLabel={t("slideNext")}
                onPrev={() => jumpSlide(howSlide.ref.current, -1, howSlide.pause)}
                onNext={() => jumpSlide(howSlide.ref.current, 1, howSlide.pause)}
              />
            ) : null}
          </div>
        </div>
      </section>

      <section className="catalog wrap" id="katalogus">
        <div className="catalog-head">
          <div>
            <p className="pill coral">{t("catalogPill")}</p>
            <h2>{t("catalogTitle")}</h2>
            <p>{t("catalogLede")}</p>
          </div>
          <p className="stock">
            {t("catalogHits")}
            <strong>{t("catalogCount", { n: filtered.length })}</strong>
          </p>
        </div>
        <div className="finder">
          <label className="search">
            <span className="sr-only">{t("searchAria")}</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
            />
          </label>
          <div className="shelf-toggles">
            <button className={shelf === "uj" ? "chip on" : "chip"} onClick={() => setShelf(shelf === "uj" ? "mind" : "uj")}>
              {t("shelfNew")}
            </button>
            <button
              className={shelf === "nepszeru" ? "chip on" : "chip"}
              onClick={() => setShelf(shelf === "nepszeru" ? "mind" : "nepszeru")}
            >
              {t("shelfPopular")}
            </button>
          </div>
          <p className="filter-label">{t("categoriesLabel")}</p>
          <div className="filters" role="group" aria-label={t("categoryAria")}>
            <button className={category === "Mind" ? "chip dark" : "chip"} onClick={() => setCategory("Mind")}>
              {t("categoryAll")}
            </button>
            {CATEGORIES.map((item) => (
              <button
                key={item}
                className={category === item ? "chip dark" : "chip"}
                onClick={() => setCategory(item)}
              >
                {categoryLabel(item)}
              </button>
            ))}
          </div>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <p>{t("emptyShelf")}</p>
            <button className="btn ghost" onClick={() => document.getElementById("kivansag")?.scrollIntoView({ behavior: "smooth" })}>
              {t("emptyWish")}
            </button>
          </div>
        ) : (
          <>
            <div className="grid">
              {shown.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onOpen={() => go({ name: "item", id: item.id })}
                  name={itemCopy(item).name}
                  blurb={itemCopy(item).blurb}
                  category={categoryLabel(item.category)}
                  condition={conditionLabel(item.condition)}
                  popular={t("popularTag")}
                  fresh={t("newTag")}
                  price={`${ft(item.dailyPrice, locale)}${t("perDay")}`}
                />
              ))}
            </div>
            {mobileCatalog && visibleCount < filtered.length ? (
              <button className="btn ghost wide load-more" type="button" onClick={() => setVisibleCount((count) => count + 6)}>
                {t("loadMore")}
              </button>
            ) : null}
          </>
        )}
      </section>

      <section className="drop" id="beadas">
        <div className="wrap drop-grid">
          <div>
            <p className="pill yellow">{t("dropPill")}</p>
            <h2>{t("dropTitle")}</h2>
            <p>{t("dropLede")}</p>
            <div className="rule-pair">
              <article>
                <span className="pill green">{t("months16")}</span>
                <h3>{t("freeShelf")}</h3>
                <p>{t("freeShelfText")}</p>
              </article>
              <article className="sand">
                <span className="pill coral">{t("fromMonth7")}</span>
                <h3>{t("tokenFee")}</h3>
                <p>{t("tokenFeeText", { fee: ft(SHELF_FEE, locale), pct: Math.round(COMMISSION * 100) })}</p>
              </article>
            </div>
            <div className="estimator">
              <p>
                {t("estimatorTitleBefore")}
                <strong>{t("estimatorTitleStrong")}</strong>
                {t("estimatorTitleAfter")}
              </p>
              <label>
                {t("rentsPerMonth", { n: rents })}
                <input type="range" min="1" max="12" value={rents} onChange={(event) => setRents(Number(event.target.value))} />
              </label>
              <label>
                {t("avgRent", { price: ft(daily, locale) })}
                <input type="range" min="500" max="8000" step="100" value={daily} onChange={(event) => setDaily(Number(event.target.value))} />
              </label>
              <p className="estimate">
                {t("yourShare", { price: ft(estimate, locale) })}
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
                description: dropNote.trim() || t("dropDefaultNote"),
                dailyPrice: daily,
                area: dropMail.trim(),
              })
              setDropDone(t("dropDone"))
              setDropName("")
              setDropNote("")
              setDropMail("")
            }}
          >
            <h3>{t("dropFormTitle")}</h3>
            <p>{t("dropFormLede")}</p>
            <label>
              {t("dropName")}
              <input value={dropName} onChange={(event) => setDropName(event.target.value)} placeholder={t("dropNamePh")} required />
            </label>
            <label>
              {t("dropCat")}
              <select value={dropCategory} onChange={(event) => setDropCategory(event.target.value as Category)}>
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {categoryLabel(item)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("dropState")}
              <input value={dropNote} onChange={(event) => setDropNote(event.target.value)} placeholder={t("dropStatePh")} />
            </label>
            <label>
              {t("dropEmail")}
              <input type="email" value={dropMail} onChange={(event) => setDropMail(event.target.value)} placeholder="kovacs.bela@email.hu" required />
            </label>
            <button className="btn coral wide" type="submit">
              {t("dropSend")}
            </button>
            {dropDone ? <p className="note ok">{dropDone}</p> : null}
          </form>
        </div>
      </section>

      <section className="pricing wrap" id="arazas">
        <p className="pill">{t("pricePill")}</p>
        <h2>{t("priceTitle")}</h2>
        <p className="center-lede">{t("priceLede")}</p>
        <div className="price-grid">
          <article className="price-card">
            <p className="pill">{t("priceShort")}</p>
            <h3>{t("priceCasual")}</h3>
            <p>{t("priceCasualText")}</p>
            <p className="price-box">
              {t("dailyRates")}
              <strong>{t("dailyRange")}</strong>
            </p>
            <ul>
              <li>{t("priceLi1")}</li>
              <li>{t("priceLi2")}</li>
              <li>{t("priceLi3")}</li>
            </ul>
            <button className="btn ghost wide" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              {t("browseDaily")}
            </button>
          </article>
          <article className="price-card featured">
            <span className="ribbon">{t("popularRibbon")}</span>
            <p className="pill">{t("priceWeek")}</p>
            <h3>{t("priceWeekTitle")}</h3>
            <p>{t("priceWeekText")}</p>
            <p className="price-box">
              {t("weekendRate")}
              <strong>{t("weekendRateValue")}</strong>
            </p>
            <ul>
              <li>{t("weekLi1")}</li>
              <li>{t("weekLi2")}</li>
              <li>{t("weekLi3")}</li>
            </ul>
            <button className="btn coral wide" onClick={() => document.getElementById("katalogus")?.scrollIntoView({ behavior: "smooth" })}>
              {t("weekCta")}
            </button>
          </article>
          <article className="price-card">
            <p className="pill green">{t("forLenders")}</p>
            <h3>{t("partnerTitle")}</h3>
            <p>{t("partnerText")}</p>
            <p className="price-box">
              {t("partnerFee")}
              <strong>{t("partnerShare", { pct: Math.round((1 - COMMISSION) * 100) })}</strong>
            </p>
            <ul>
              <li>{t("partnerLi1")}</li>
              <li>{t("partnerLi2", { pct: Math.round(COMMISSION * 100) })}</li>
              <li>{t("partnerLi3", { fee: ft(SHELF_FEE, locale) })}</li>
            </ul>
            <button className="btn green wide" onClick={() => go({ name: "submit" })}>
              {t("partnerCta")}
            </button>
          </article>
        </div>
      </section>

      <section className="about wrap" id="rolunk">
        <div className="about-art">
          <WarehouseArt />
          <p>{t("aboutQuote")}</p>
        </div>
        <div>
          <p className="pill">{t("aboutPill")}</p>
          <h2>{t("aboutTitle")}</h2>
          <p>{t("aboutP1")}</p>
          <p>{t("aboutP2")}</p>
          <div className="stats">
            <p>
              <strong>{ITEMS.length}</strong>
              {t("statItems")}
            </p>
            <p>
              <strong>0 Ft</strong>
              {t("statBrowse")}
            </p>
            <p>
              <strong>{t("statFreeValue")}</strong>
              {t("statFree")}
            </p>
          </div>
        </div>
      </section>

      <section className="wish-band" id="kivansag">
        <div className="wrap wish-card">
          <div>
            <p className="pill coral">{t("wishPill")}</p>
            <h2>{t("wishTitle")}</h2>
            <p>{t("wishLede")}</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              const text = wish.trim()
              if (!text) return
              store.addWish(text)
              setWish("")
              setWishNote(t("wishDone"))
            }}
          >
            <label className="sr-only" htmlFor="wish">{t("wishAria")}</label>
            <input
              id="wish"
              value={wish}
              onChange={(event) => setWish(event.target.value)}
              placeholder={t("wishPh")}
            />
            <button className="btn green wide" type="submit">
              {t("wishSend")}
            </button>
            <div className="wish-chips">
              {wishes.map((item) => (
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
        <p className="pill">{t("faqPill")}</p>
        <h2>{t("faqTitle")}</h2>
        <p className="center-lede">{t("faqLede")}</p>
        <div className="faq">
          {faq.map((item) => (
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
  name,
  blurb,
  category,
  condition,
  popular,
  fresh,
  price,
}: {
  item: (typeof ITEMS)[number]
  onOpen: () => void
  name: string
  blurb: string
  category: string
  condition: string
  popular: string
  fresh: string
  price: string
}) {
  return (
    <article className="card">
      <button className="card-hit" onClick={onOpen}>
        <div className="card-top">
          {item.popularity >= 90 ? <span className="pill yellow">{popular}</span> : null}
          {item.isNew ? <span className="pill coral">{fresh}</span> : null}
          <span className="pill">{condition}</span>
        </div>
        <div className={`card-art cat-${slug(item.category)}`}>
          <CategoryMark category={item.category} />
          <span className="price-tag">{price}</span>
        </div>
        <div className="card-body">
          <p className="kicker">{category}</p>
          <h3>{name}</h3>
          <p>{blurb}</p>
        </div>
      </button>
    </article>
  )
}

function useMobileCatalog() {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 859px)").matches)
  useEffect(() => {
    const media = window.matchMedia("(max-width: 859px)")
    const onChange = () => setMobile(media.matches)
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])
  return mobile
}

function useAutoSlide(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null)
  const pauseRef = useRef(() => {})

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let direction = 1
    let frame = 0
    let last = performance.now()
    let pausedUntil = 0
    let holding = false
    let visible = true
    let startX = 0
    let startY = 0
    const speed = 32

    const pause = (ms = 1800) => {
      holding = false
      pausedUntil = performance.now() + ms
    }
    pauseRef.current = () => pause(2200)

    const point = (event: PointerEvent | TouchEvent) => {
      if ("touches" in event) return event.touches[0] ?? event.changedTouches[0]
      return event
    }
    const hold = (event: PointerEvent | TouchEvent) => {
      const p = point(event)
      if (!p) return
      startX = p.clientX
      startY = p.clientY
    }
    const move = (event: PointerEvent | TouchEvent) => {
      const p = point(event)
      if (!p) return
      const dx = Math.abs(p.clientX - startX)
      const dy = Math.abs(p.clientY - startY)
      if (dx > 10 && dx > dy) holding = true
    }
    const release = () => pause()

    el.addEventListener("pointerdown", hold)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", release)
    el.addEventListener("pointercancel", release)
    el.addEventListener("touchstart", hold, { passive: true })
    el.addEventListener("touchmove", move, { passive: true })
    el.addEventListener("touchend", release)
    el.addEventListener("touchcancel", release)
    el.addEventListener("wheel", release, { passive: true })

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.15 },
    )
    observer.observe(el)

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const max = el.scrollWidth - el.clientWidth
      if (visible && !holding && now >= pausedUntil && max > 8) {
        const next = Math.min(max, Math.max(0, el.scrollLeft + direction * speed * dt))
        el.scrollTo({ left: next, behavior: "auto" })
        if (next >= max - 0.5) direction = -1
        else if (next <= 0.5) direction = 1
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      pauseRef.current = () => {}
      el.removeEventListener("pointerdown", hold)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", release)
      el.removeEventListener("pointercancel", release)
      el.removeEventListener("touchstart", hold)
      el.removeEventListener("touchmove", move)
      el.removeEventListener("touchend", release)
      el.removeEventListener("touchcancel", release)
      el.removeEventListener("wheel", release)
    }
  }, [enabled])

  return { ref, pause: () => pauseRef.current() }
}

function jumpSlide(el: HTMLDivElement | null, dir: -1 | 1, pause: () => void) {
  if (!el) return
  const cards = [...el.querySelectorAll("article")]
  const step = cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : el.clientWidth * 0.8
  const max = el.scrollWidth - el.clientWidth
  const next = Math.max(0, Math.min(max, el.scrollLeft + dir * step))
  pause()
  el.scrollTo({ left: next, behavior: "smooth" })
}

function SlideNav({
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
}: {
  prevLabel: string
  nextLabel: string
  onPrev: () => void
  onNext: () => void
}) {
  return (
    <div className="slide-nav">
      <button type="button" onClick={onPrev} aria-label={prevLabel}>
        <SlideArrow dir="prev" />
      </button>
      <button type="button" onClick={onNext} aria-label={nextLabel}>
        <SlideArrow dir="next" />
      </button>
    </div>
  )
}

function SlideArrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d={dir === "prev" ? "M15 5 8 12l7 7" : "M9 5l7 7-7 7"}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function slug(category: Category) {
  return category
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}
