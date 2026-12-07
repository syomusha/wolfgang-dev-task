function SearchBox({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search categories"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      />
  )

}

export default SearchBox