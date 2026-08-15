import { useState } from 'react'
import { useTasks } from '../context/TaskContext.jsx'
import { COLUMNS } from '../context/TaskContext.jsx'

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', tags: '' }

export default function AddTaskForm({ open, onClose }) {
  const { addTask } = useTasks()
  const [form, setForm] = useState(EMPTY)

  if (!open) return null

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    addTask({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
      tags: form.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    })
    setForm(EMPTY)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-md border border-peg-line bg-peg-panel p-5 shadow-cardLift animate-pin-drop"
      >
        <h2 className="mb-4 font-display text-lg font-semibold text-paper">New task</h2>

        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
          Title
        </label>
        <input
          autoFocus
          value={form.title}
          onChange={set('title')}
          placeholder="What needs doing?"
          className="mb-3 w-full rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper placeholder:text-paper/30 focus:border-brass focus:outline-none"
        />

        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
          Description
        </label>
        <textarea
          value={form.description}
          onChange={set('description')}
          placeholder="Add any useful detail…"
          rows={3}
          className="mb-3 w-full resize-none rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper placeholder:text-paper/30 focus:border-brass focus:outline-none"
        />

        <div className="mb-3 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
              Column
            </label>
            <select
              value={form.status}
              onChange={set('status')}
              className="w-full rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper focus:border-brass focus:outline-none"
            >
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
              Priority
            </label>
            <select
              value={form.priority}
              onChange={set('priority')}
              className="w-full rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper focus:border-brass focus:outline-none"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
          Tags <span className="normal-case text-paper/30">(comma separated)</span>
        </label>
        <input
          value={form.tags}
          onChange={set('tags')}
          placeholder="design, urgent"
          className="mb-5 w-full rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper placeholder:text-paper/30 focus:border-brass focus:outline-none"
        />

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded px-4 py-2 text-sm text-paper/60 hover:text-paper"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded bg-brass px-4 py-2 text-sm font-medium text-peg-bg hover:bg-brass/90"
          >
            Pin task
          </button>
        </div>
      </form>
    </div>
  )
}
