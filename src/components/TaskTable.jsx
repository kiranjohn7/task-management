import { Link } from 'react-router-dom'

export default function TaskTable({ tasks, onDelete }) {
  return (
    <table className="w-full bg-white shadow rounded overflow-hidden">
      <thead className="bg-gray-100">
        <tr>
          {['Title', 'Due Date', 'Status', 'Actions'].map(h => (
            <th key={h} className="p-2 text-left">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task.id} className="border-t">
            <td className="p-2">{task.title}</td>
            <td className="p-2">{task.dueDate}</td>
            <td className="p-2">{task.completed ? '✅' : '❌'}</td>
            <td className="p-2 space-x-2">
              <Link to={`/tasks/${task.id}/edit`} className="text-blue-600 hover:underline">
                Edit
              </Link>
              <button
                onClick={() => onDelete(task.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}