import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import TaskForm from '../components/TaskForm'

export default function EditTask() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('tasks')||'[]')
    setInitial(all.find(t => t.id === id) || {})
  }, [id])

  if (!initial) return <p>Loading…</p>

  return (
    <>
      <h2 className="text-2xl mb-4">Edit Task</h2>
      <TaskForm initial={initial} onSubmit={data => {
        const all = JSON.parse(localStorage.getItem('tasks')||'[]')
        const updated = all.map(t => t.id === id ? { ...t, ...data } : t)
        localStorage.setItem('tasks', JSON.stringify(updated))
        navigate('/tasks')
      }} />
    </>
  )
}