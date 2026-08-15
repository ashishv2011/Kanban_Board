// Compact unique id — good enough for a client-only board with no backend.
export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}
