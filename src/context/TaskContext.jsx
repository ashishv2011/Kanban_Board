import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { makeId } from '../utils/id.js'
import { loadTasks, saveTasks } from '../utils/storage.js'

export const COLUMNS = [
  { id: 'todo', title: 'To Do', accent: 'rust' },
  { id: 'in-progress', title: 'In Progress', accent: 'mustard' },
  { id: 'done', title: 'Done', accent: 'teal' },
]

const SEED_TASKS = [
  {
    id: makeId(),
    title: 'Sketch the board layout',
    description: 'Rough out columns, spacing, and card anatomy before wiring up state.',
    status: 'done',
    priority: 'medium',
    tags: ['design'],
    createdAt: Date.now() - 1000 * 60 * 60 * 26,
  },
  {
    id: makeId(),
    title: 'Wire up drag and drop',
    description: 'Move cards between columns and keep the order stable on drop.',
    status: 'in-progress',
    priority: 'high',
    tags: ['engineering'],
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: makeId(),
    title: 'Write the README',
    description: 'Cover setup, scripts, and deployment so the repo is self-explanatory.',
    status: 'todo',
    priority: 'low',
    tags: ['docs'],
    createdAt: Date.now() - 1000 * 60 * 30,
  },
]

const TaskContext = createContext(null)

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => loadTasks() ?? SEED_TASKS)

  // Persist any time the task list changes, so a refresh never loses work.
  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      {
        id: makeId(),
        status: 'todo',
        priority: 'medium',
        tags: [],
        createdAt: Date.now(),
        ...task,
      },
    ])
  }

  const updateTask = (id, patch) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const moveTask = (id, status) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  const tasksByColumn = useMemo(() => {
    const grouped = Object.fromEntries(COLUMNS.map((c) => [c.id, []]))
    for (const task of tasks) {
      if (grouped[task.status]) grouped[task.status].push(task)
    }
    return grouped
  }, [tasks])

  const value = { tasks, tasksByColumn, addTask, updateTask, deleteTask, moveTask }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used inside a TaskProvider')
  return ctx
}
