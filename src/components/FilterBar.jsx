export default function FilterBar({ brands, selectedBrand, onBrandChange }) {
  return (
    <div>
      <select
        value={selectedBrand}
        onChange={(e) => onBrandChange(e.target.value)}
        className="w-full sm:w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white text-gray-900 focus:outline-none focus:border-indigo-500 transition cursor-pointer"
      >
        <option value="">All Brands</option>
        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>
    </div>
  );
}
