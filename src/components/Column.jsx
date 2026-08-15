import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard.jsx'

const ACCENT_DOT = {
  rust: 'bg-rust',
  mustard: 'bg-mustard',
  teal: 'bg-teal',
}

export default function Column({ column, tasks, onOpenTask }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <div className="flex w-[300px] shrink-0 flex-col md:w-full">
      <div className="mb-3 flex items-center gap-2 px-1">
        <span className={`h-2 w-2 rounded-full ${ACCENT_DOT[column.accent]}`} />
        <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-paper/90">
          {column.title}
        </h2>
        <span className="ml-auto font-mono text-xs text-paper/40">{tasks.length}</span>
      </div>

      <div
        ref={setNodeRef}
        className={[
          'flex min-h-[200px] flex-1 flex-col gap-4 rounded-md border p-3 transition-colors',
          isOver ? 'border-brass/60 bg-peg-panelLight' : 'border-peg-line bg-peg-panel',
        ].join(' ')}
      >
        {tasks.length === 0 && (
          <p className="mt-6 px-2 text-center font-mono text-xs text-paper/30">
            Nothing pinned here yet.
          </p>
        )}
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onOpen={onOpenTask} />
        ))}
      </div>
    </div>
  )
}
