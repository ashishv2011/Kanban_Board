import { useState } from 'react'
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { COLUMNS, useTasks } from '../context/TaskContext.jsx'
import Column from './Column.jsx'
import TaskModal from './TaskModal.jsx'

export default function Board() {
  const { tasksByColumn, moveTask, tasks } = useTasks()
  const [openTask, setOpenTask] = useState(null)

  // Require a small drag distance before a click becomes a drag, so
  // clicking a card to open its modal still works reliably.
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } })
  )

  const handleDragEnd = ({ active, over }) => {
    if (!over) return
    const newStatus = over.id
    const task = tasks.find((t) => t.id === active.id)
    if (task && task.status !== newStatus) {
      moveTask(active.id, newStatus)
    }
  }

  // Keep the modal's task reference fresh after edits/deletes.
  const currentOpenTask = openTask ? tasks.find((t) => t.id === openTask.id) ?? null : null

  return (
    <>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              column={column}
              tasks={tasksByColumn[column.id]}
              onOpenTask={setOpenTask}
            />
          ))}
        </div>
      </DndContext>

      <TaskModal
        key={currentOpenTask?.id ?? 'none'}
        task={currentOpenTask}
        onClose={() => setOpenTask(null)}
      />
    </>
  )
}