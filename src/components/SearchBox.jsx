function SearchBox({ value, onChange }) {
  return (
    <input
      className="form-control rounded-pill flex-grow-1 w-auto"
      type="search"
      placeholder="Search categories"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}

export default SearchBox
