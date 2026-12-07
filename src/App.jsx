import { useState } from 'react'
import AwardsList from './components/AwardsList'
import { awards } from './data/awards'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const filteredAwards = awards.filter((award) =>
    award.category.toLowerCase().includes(searchTerm.toLowerCase()))
  
  return (
    <>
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
