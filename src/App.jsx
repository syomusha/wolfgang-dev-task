import { useState } from 'react'
import AwardsList from './components/AwardsList'
import { awards } from './data/awards'
import SearchBox from './components/SearchBox'
import GroupFilter from './components/GroupFilter'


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
      <GroupFilter groups={groups} value={selectedGroup} onChange={setSelectedGroup} />
      <SearchBox value={searchTerm} onChange={setSearchTerm} />
      <AwardsList awards={filteredAwards} />
    </>
  )
}

export default App
