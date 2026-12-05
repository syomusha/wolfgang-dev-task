import AwardItem from './components/AwardItem'
import { awards } from './data/awards'

function App() {
  return <AwardItem award={awards[0]} />
}

export default App
