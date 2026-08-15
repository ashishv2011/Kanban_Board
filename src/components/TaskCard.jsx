import { useDraggable } from '@dnd-kit/core'
import PriorityFlag from './PriorityFlag.jsx'

const TILTS = ['card-tilt-1', 'card-tilt-2', 'card-tilt-3', 'card-tilt-4']

// Deterministic "random" tilt so a card doesn't jump to a new angle on every render.
function tiltFor(id) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash + id.charCodeAt(i)) % TILTS.length
  return TILTS[hash]
}

export default function TaskCard({ task, onOpen }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        zIndex: 50,
      }
    : undefined

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onClick={() => !isDragging && onOpen(task)}
      className={[
        'group relative cursor-grab select-none rounded-sm bg-paper p-3.5 text-paper-ink shadow-card',
        'transition-shadow active:cursor-grabbing',
        isDragging ? 'opacity-40' : tiltFor(task.id),
        isDragging ? '' : 'hover:shadow-cardLift hover:rotate-0',
      ].join(' ')}
    >
      {/* Pin */}
      <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-brass shadow-[0_1px_2px_rgba(0,0,0,0.5)] ring-2 ring-brass-dim/40" />

      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="font-display text-[15px] font-semibold leading-snug text-paper-ink">
          {task.title}
        </h3>
      </div>

      {task.description && (
        <p className="mb-3 line-clamp-2 text-[13px] leading-relaxed text-paper-ink/70">
          {task.description}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <PriorityFlag priority={task.priority} />
        {task.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {task.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-paper-ink/10 px-2 py-0.5 font-mono text-[10px] text-paper-ink/70"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
