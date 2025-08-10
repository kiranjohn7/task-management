import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import TaskTable from '../components/TaskTable'
import Pagination from '../components/Pagination'

export default function Home() {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('tasks')||'[]'))
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const perPage = 5

  // persist
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const filtered = tasks.filter(t => 
    t.title.toLowerCase().includes(search.toLowerCase())
  )

  const pageCount = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page-1)*perPage, page*perPage)

  const handleDelete = id => setTasks(tasks.filter(t => t.id !== id))

  return (
    <>
      <SearchBar query={search} onChange={setSearch} />
      <TaskTable tasks={paginated} onDelete={handleDelete} />
      <Pagination page={page} totalPages={pageCount} onChange={setPage}/>
    </>
  )
}