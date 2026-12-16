export type Category =
  | "Szerszám"
  | "Sport"
  | "Kert"
  | "Babaholmi"
  | "Konyha"
  | "Műszaki"

export const CATEGORIES: Category[] = [
  "Szerszám",
  "Sport",
  "Kert",
  "Babaholmi",
  "Konyha",
  "Műszaki",
]

export type Condition = "Kiváló" | "Jó" | "Használt, de bírja"

export type DurationId = "1nap" | "3nap" | "hetvege" | "1het"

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
}

export type Mode = "fix" | "bid"

export type CartLine = {
  itemId: string
  mode: Mode
  duration: DurationId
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

export const DURATIONS: { id: DurationId; label: string }[] = [
  { id: "1nap", label: "1 nap" },
  { id: "3nap", label: "3 nap" },
  { id: "hetvege", label: "Hétvége" },
  { id: "1het", label: "1 hét" },
]

export const SHELF_FEE = 1990
export const COMMISSION = 0.18

export function durationLabel(id: DurationId) {
  return DURATIONS.find((d) => d.id === id)?.label ?? id
}

export function fixedPrice(item: Item, duration: DurationId) {
  if (duration === "hetvege") return item.weekendPrice
  if (duration === "1het") return item.dailyPrice * 6
  if (duration === "3nap") return item.dailyPrice * 3
  return item.dailyPrice
}

export function ft(value: number) {
  return new Intl.NumberFormat("hu-HU", {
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
