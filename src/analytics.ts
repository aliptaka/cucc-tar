const MEASUREMENT_ID = "G-WL7Z69ENJE"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function pagePath() {
  const hash = window.location.hash.replace(/^#/, "") || "/"
  return hash.startsWith("/") ? hash : `/${hash}`
}

export function trackPageView() {
  if (typeof window.gtag !== "function") return
  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
    page_path: pagePath(),
    send_to: MEASUREMENT_ID,
  })
}
