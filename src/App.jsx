import YearSection from './components/YearSection'
import { awards } from './data/awards'

function App() {
  return <YearSection year={2025} awards={awards.filter((award) => award.year === 2025)} />
}

export default App
