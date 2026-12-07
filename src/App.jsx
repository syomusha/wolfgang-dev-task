import { useState } from 'react'
import AwardsList from './components/AwardsList'
import { awards } from './data/awards'
import SearchBox from './components/SearchBox'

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
      <SearchBox value={searchTerm} onChange={setSearchTerm} />
      <AwardsList awards={filteredAwards} />
    </>
  )
}

export default App
