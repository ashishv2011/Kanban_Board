const STORAGE_KEY = 'pegboard.tasks.v1'

/**
 * Reads the saved task list from localStorage.
 * Returns null if nothing is saved yet, or if storage is unavailable
 * (private browsing, disabled storage, corrupted data, etc.) so the
 * caller can fall back to seed data without crashing the app.
 */
export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch (err) {
    console.warn('Pegboard: could not read saved tasks, starting fresh.', err)
    return null
  }
}

/**
 * Persists the task list to localStorage. Failures (quota exceeded,
 * storage disabled) are caught so a save error never breaks the UI.
 */
export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (err) {
    console.warn('Pegboard: could not persist tasks.', err)
  }
}
