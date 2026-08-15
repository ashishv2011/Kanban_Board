import { useState } from 'react'
import { useTasks, COLUMNS } from '../context/TaskContext.jsx'

export default function TaskModal({ task, onClose }) {
  const { updateTask, deleteTask } = useTasks()
  const [draft, setDraft] = useState(task)
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  if (!task || !draft) return null

  const set = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }))

  const commit = (patch) => {
    setDraft((d) => ({ ...d, ...patch }))
    updateTask(task.id, patch)
  }

  const handleDelete = () => {
    deleteTask(task.id)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-md border border-peg-line bg-peg-panel p-5 shadow-cardLift animate-pin-drop"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <input
            value={draft.title}
            onChange={set('title')}
            onBlur={() => commit({ title: draft.title })}
            className="flex-1 bg-transparent font-display text-xl font-semibold text-paper focus:outline-none focus:ring-0"
          />
          <button
            onClick={onClose}
            className="shrink-0 rounded px-2 py-1 text-paper/50 hover:bg-peg-panelLight hover:text-paper"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
          Description
        </label>
        <textarea
          value={draft.description}
          onChange={set('description')}
          onBlur={() => commit({ description: draft.description })}
          rows={4}
          placeholder="Add any useful detail…"
          className="mb-4 w-full resize-none rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper placeholder:text-paper/30 focus:border-brass focus:outline-none"
        />

        <div className="mb-4 grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-paper/50">
              Column
            </label>
            <select
              value={draft.status}
              onChange={(e) => commit({ status: e.target.value })}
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
              value={draft.priority}
              onChange={(e) => commit({ priority: e.target.value })}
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
          value={Array.isArray(draft.tags) ? draft.tags.join(', ') : ''}
          onChange={(e) => setDraft((d) => ({ ...d, tags: e.target.value }))}
          onBlur={() =>
            commit({
              tags: (typeof draft.tags === 'string' ? draft.tags : draft.tags.join(', '))
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean),
            })
          }
          className="mb-6 w-full rounded border border-peg-line bg-peg-bg px-3 py-2 text-sm text-paper focus:border-brass focus:outline-none"
        />

        <div className="flex items-center justify-between border-t border-peg-line pt-4">
          {confirmingDelete ? (
            <div className="flex items-center gap-2 text-sm">
              <span className="text-paper/60">Delete this task?</span>
              <button
                onClick={handleDelete}
                className="rounded bg-rust px-3 py-1.5 font-medium text-paper hover:bg-rust/90"
              >
                Delete
              </button>
              <button
                onClick={() => setConfirmingDelete(false)}
                className="rounded px-3 py-1.5 text-paper/50 hover:text-paper"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmingDelete(true)}
              className="rounded px-3 py-1.5 text-sm text-rust hover:bg-rust/10"
            >
              Delete task
            </button>
          )}
          <span className="font-mono text-[11px] text-paper/30">
            Created {new Date(task.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  )
}