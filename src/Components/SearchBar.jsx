

const SearchBar = ({ city, setCity, onSearch }) => {
  return (
    <div className="flex gap-2 items-center">
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter City"
        className="flex-1 border p-2 rounded-lg"
      />
      <button
        onClick={onSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
