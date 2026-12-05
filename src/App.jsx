import AwardGroup from './components/AwardGroup'
import { awards } from './data/awards'

function App() {
  return <AwardGroup group="Global Search Awards" awards={awards.slice(0, 2)} />
}

export default App
