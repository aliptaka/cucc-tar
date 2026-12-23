import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { findItem } from "./catalog"
import {
  periodLabel,
  type CartLine,
  type Reservation,
  type Submission,
  type User,
} from "./types"

const KEY = "cucc-tar-v1"

type State = {
  user: User | null
  cart: CartLine[]
  bids: Record<string, { amount: number; count: number }>
  reservations: Reservation[]
  submissions: Submission[]
  wishes: string[]
  messages: string[]
}

const empty: State = {
  user: null,
  cart: [],
  bids: {},
  reservations: [],
  submissions: [],
  wishes: [],
  messages: [],
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as Partial<State>
    return {
      user: parsed.user ?? null,
      cart: Array.isArray(parsed.cart) ? parsed.cart.filter(isCartLine) : [],
      bids: parsed.bids && typeof parsed.bids === "object" ? parsed.bids : {},
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
      wishes: Array.isArray(parsed.wishes) ? parsed.wishes : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    }
  } catch {
    return empty
  }
}

type Store = State & {
  login: (user: User) => void
  logout: () => void
  putInCart: (line: CartLine) => void
  removeFromCart: (itemId: string) => void
  clearCart: () => void
  placeBid: (itemId: string, amount: number) => boolean
  liveBid: (itemId: string, fallback: number) => number
  liveBidCount: (itemId: string, fallback: number) => number
  reserve: (input: {
    contactName: string
    email: string
    phone: string
    note: string
    locale?: string
    itemName?: (itemId: string) => string
  }) => Reservation | null
  submitItem: (input: Omit<Submission, "id" | "createdAt">) => Submission
  addWish: (text: string) => void
  addMessage: (text: string) => void
}

const Ctx = createContext<Store | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state))
  }, [state])

  const store = useMemo<Store>(() => {
    return {
      ...state,
      login: (user) => setState((s) => ({ ...s, user })),
      logout: () => setState((s) => ({ ...s, user: null })),
      putInCart: (line) =>
        setState((s) => ({
          ...s,
          cart: [...s.cart.filter((entry) => entry.itemId !== line.itemId), line],
        })),
      removeFromCart: (itemId) =>
        setState((s) => ({ ...s, cart: s.cart.filter((entry) => entry.itemId !== itemId) })),
      clearCart: () => setState((s) => ({ ...s, cart: [] })),
      placeBid: (itemId, amount) => {
        const item = findItem(itemId)
        const current = state.bids[itemId]?.amount ?? item?.currentBid ?? 0
        if (amount <= current) return false
        const count = (state.bids[itemId]?.count ?? item?.bidCount ?? 0) + 1
        setState((s) => ({
          ...s,
          bids: { ...s.bids, [itemId]: { amount, count } },
        }))
        return true
      },
      liveBid: (itemId, fallback) => state.bids[itemId]?.amount ?? fallback,
      liveBidCount: (itemId, fallback) => state.bids[itemId]?.count ?? fallback,
      reserve: (input) => {
        if (state.cart.length === 0) return null
        const lines = state.cart.flatMap((line) => {
          const item = findItem(line.itemId)
          if (!item) return []
          return [
            {
              itemId: item.id,
              name: input.itemName?.(item.id) ?? item.name,
              mode: line.mode,
              durationLabel: periodLabel(line.start, line.end, input.locale),
              amount: line.amount,
              deposit: item.deposit,
            },
          ]
        })
        const reservation: Reservation = {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          contactName: input.contactName,
          email: input.email,
          phone: input.phone,
          note: input.note,
          lines,
        }
        setState((s) => ({
          ...s,
          cart: [],
          reservations: [reservation, ...s.reservations],
        }))
        return reservation
      },
      submitItem: (input) => {
        const submission: Submission = {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...input,
        }
        setState((s) => ({ ...s, submissions: [submission, ...s.submissions] }))
        return submission
      },
      addWish: (text) => setState((s) => ({ ...s, wishes: [text, ...s.wishes] })),
      addMessage: (text) => setState((s) => ({ ...s, messages: [text, ...s.messages] })),
    }
  }, [state])

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useStore() {
  const store = useContext(Ctx)
  if (!store) throw new Error("A store a StoreProvideren belül érhető el.")
  return store
}

function isCartLine(line: unknown): line is CartLine {
  if (!line || typeof line !== "object") return false
  const value = line as Partial<CartLine>
  return (
    typeof value.itemId === "string" &&
    (value.mode === "fix" || value.mode === "bid") &&
    typeof value.start === "string" &&
    typeof value.end === "string" &&
    typeof value.amount === "number"
  )
}
