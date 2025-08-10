import { useNavigate } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
export default function CreateTask() {
  const navigate = useNavigate()
  return (
    <>
      <h2 className="text-2xl mb-4">New Task</h2>
      <TaskForm onSubmit={data => {
        const id = Date.now().toString()
        const existing = JSON.parse(localStorage.getItem('tasks')||'[]')
        localStorage.setItem('tasks', JSON.stringify([...existing, { id, ...data }]))
        navigate('/tasks')
      }} />
    </>
  )
}