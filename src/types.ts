export type Category =
  | "Szerszám"
  | "Sport"
  | "Kert"
  | "Babaholmi"
  | "Konyha"
  | "Műszaki"
  | "Furcsaságok"

export const CATEGORIES: Category[] = [
  "Szerszám",
  "Sport",
  "Kert",
  "Babaholmi",
  "Konyha",
  "Műszaki",
  "Furcsaságok",
]

export type Condition = "Kiváló" | "Jó" | "Használt, de bírja"

export type BidRule = {
  weekends?: boolean
  months?: number[]
  monthDays?: string[]
}

export type Item = {
  id: string
  name: string
  category: Category
  blurb: string
  description: string
  condition: Condition
  dailyPrice: number
  weekendPrice: number
  deposit: number
  currentBid: number
  bidCount: number
  popularity: number
  isNew: boolean
  owner: string
  includes: string[]
  bidRule: BidRule
}

export type Mode = "fix" | "bid"

export type CartLine = {
  itemId: string
  mode: Mode
  start: string
  end: string
  amount: number
}

export type User = {
  name: string
  email: string
}

export type Reservation = {
  id: string
  createdAt: string
  contactName: string
  email: string
  phone: string
  note: string
  lines: {
    itemId: string
    name: string
    mode: Mode
    durationLabel: string
    amount: number
    deposit: number
  }[]
}

export type Submission = {
  id: string
  createdAt: string
  title: string
  category: Category
  condition: Condition
  description: string
  dailyPrice: number
  area: string
}

export type View =
  | { name: "home" }
  | { name: "item"; id: string }
  | { name: "cart" }
  | { name: "submit" }
  | { name: "account" }
  | { name: "login" }

export const SHELF_FEE = 1990
export const COMMISSION = 0.18
export const MAX_RENT_DAYS = 90

export function isoDate(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

export function parseIso(iso: string) {
  const [year, month, day] = iso.split("-").map(Number)
  return new Date(year, month - 1, day)
}

export function todayIso() {
  return isoDate(new Date())
}

export function isBidDay(item: Item, iso: string) {
  const date = parseIso(iso)
  const rule = item.bidRule
  const weekday = date.getDay()
  if (rule.weekends && (weekday === 0 || weekday === 6)) return true
  if (rule.months?.includes(date.getMonth() + 1)) return true
  const monthDay = iso.slice(5)
  return Boolean(rule.monthDays?.includes(monthDay))
}

export function daysInRange(start: string, end: string) {
  const days: string[] = []
  const cursor = parseIso(start)
  const last = parseIso(end)
  while (cursor <= last) {
    days.push(isoDate(cursor))
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

export function periodMode(item: Item, start: string, end: string): Mode {
  return daysInRange(start, end).some((iso) => isBidDay(item, iso)) ? "bid" : "fix"
}

export function periodLabel(start: string, end: string, locale = "hu-HU") {
  const format = (iso: string) =>
    parseIso(iso).toLocaleDateString(locale, { month: "short", day: "numeric" })
  return start === end ? format(start) : `${format(start)} – ${format(end)}`
}

export function fixedPrice(item: Item, start: string, end: string) {
  return item.dailyPrice * daysInRange(start, end).length
}

export function ft(value: number, locale = "hu-HU") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(value)
}

export function toHash(view: View) {
  switch (view.name) {
    case "home":
      return "#/"
    case "item":
      return `#/targy/${encodeURIComponent(view.id)}`
    case "cart":
      return "#/kosar"
    case "submit":
      return "#/beadas"
    case "account":
      return "#/fiok"
    case "login":
      return "#/belepes"
  }
}

export function parseHash(hash: string): View {
  const path = hash.replace(/^#/, "") || "/"
  if (path === "/" || path === "") return { name: "home" }
  if (path.startsWith("/targy/")) {
    return { name: "item", id: decodeURIComponent(path.slice("/targy/".length)) }
  }
  if (path === "/kosar") return { name: "cart" }
  if (path === "/beadas") return { name: "submit" }
  if (path === "/fiok") return { name: "account" }
  if (path === "/belepes") return { name: "login" }
  return { name: "home" }
}
