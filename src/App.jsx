import { useState } from 'react'
import { TaskProvider } from './context/TaskContext.jsx'
import Board from './components/Board.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'

export default function App() {
  const [formOpen, setFormOpen] = useState(false)

  return (
    <TaskProvider>
      <div className="min-h-screen px-4 py-8 md:px-10 md:py-12">
        <header className="mx-auto mb-8 flex max-w-6xl items-end justify-between">
          <div>
            <p className="mb-1 font-mono text-xs uppercase tracking-[0.2em] text-brass">
              Task board
            </p>
            <h1 className="font-display text-3xl font-bold text-paper md:text-4xl">
              Pegboard
            </h1>
          </div>
          <button
            onClick={() => setFormOpen(true)}
            className="rounded bg-brass px-4 py-2 font-medium text-peg-bg shadow-card transition-transform hover:-translate-y-0.5 hover:bg-brass/90"
          >
            + New task
          </button>
        </header>

        <main className="mx-auto max-w-6xl">
          <Board />
        </main>
      </div>

      <AddTaskForm open={formOpen} onClose={() => setFormOpen(false)} />
    </TaskProvider>
  )
}
