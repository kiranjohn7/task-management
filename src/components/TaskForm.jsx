import { useState } from 'react'

export default function TaskForm({ initial = {}, onSubmit }) {
  const [title, setTitle] = useState(initial.title || '')
  const [dueDate, setDueDate] = useState(initial.dueDate || '')
  const [completed, setCompleted] = useState(initial.completed || false)

  const handle = e => {
    e.preventDefault()
    if (!title.trim()) return alert('Title required!')
    onSubmit({ title, dueDate, completed })
  }

  return (
    <form onSubmit={handle} className="bg-white p-6 rounded shadow space-y-4">
      <div>
        <label className="block mb-1">Title</label>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <label className="block mb-1">Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={e => setDueDate(e.target.value)}
          className="w-full border p-2 rounded"
        />
      </div>
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={completed}
          onChange={e => setCompleted(e.target.checked)}
          id="completed"
          className="mr-2"
        />
        <label htmlFor="completed">Completed</label>
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
        Save
      </button>
    </form>
  )
}