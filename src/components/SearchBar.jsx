export default function SearchBar({ query, onChange }) {
  return (
    <input
      type="text"
      value={query}
      onChange={e => onChange(e.target.value)}
      placeholder="🔍 Search tasks…"
      className="w-full p-2 border rounded mb-4"
    />
  )
}