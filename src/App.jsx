import { useState } from 'react'
import AwardsList from './components/AwardsList'
import { awards } from './data/awards'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGroup, setSelectedGroup] = useState('All')

  const groups = ['All', ...new Set(awards.map((award) => award.group))]

  const filteredAwards = awards.filter(
    (award) =>
      (selectedGroup === 'All' || award.group === selectedGroup) &&
      award.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <select
        value={selectedGroup}
        onChange={(event) => setSelectedGroup(event.target.value)}
      >
        {groups.map((group) => (
          <option key={group} value={group}>
            {group}
          </option>
        ))}
      </select>
      <input
        type="search"
        placeholder="Search categories"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
      />
      <AwardsList awards={filteredAwards} />
    </>
  )
}

export default App
