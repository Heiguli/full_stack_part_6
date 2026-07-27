import Buttons from './components/Buttons'
import Statistics from './components/Statistics'
import { create } from 'zustand'

const App = () => {
  return (
    <>
      <h1>Unicafe</h1>
      <Buttons />
      <Statistics />
    </>
  )
}

export default App
