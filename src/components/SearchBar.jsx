export default function SearchBar({ value, onChange }) {
  return (
    <div className="w-full max-w-sm">
      <input
        type="text"
        placeholder="Search by title, brand, or category..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition"
      />
    </div>
  );
}
