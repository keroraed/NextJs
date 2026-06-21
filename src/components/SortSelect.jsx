export default function SortSelect({ value, onChange }) {
  return (
    <div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full sm:w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 focus:outline-none focus:border-indigo-500 transition cursor-pointer"
      >
        <option value="">Default Order</option>
        <option value="price-asc">Price: Low &rarr; High</option>
        <option value="price-desc">Price: High &rarr; Low</option>
        <option value="rating-desc">Rating: High &rarr; Low</option>
      </select>
    </div>
  );
}
