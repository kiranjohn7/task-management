import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white shadow mb-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between p-4">
        <Link to="/tasks" className="text-xl font-bold">📝 Tasker</Link>
        <Link to="/tasks/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + New Task
        </Link>
      </div>
    </header>
  )
}