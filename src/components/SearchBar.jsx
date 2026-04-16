function SearchBar({ value, setValue }) {
  return (
    <input
      placeholder="Search..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

export default SearchBar;