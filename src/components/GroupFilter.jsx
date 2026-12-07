function GroupFilter({ groups, value, onChange }) {
  return (
    <select
      className="form-select rounded-pill w-auto"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      {groups.map((group) => (
        <option key={group} value={group}>
          {group}
        </option>
      ))}
    </select>
  )
}

export default GroupFilter
