import { useCounterStore } from '../util/store'

const Statistics = () => {

  const { goodCounter, neutralCounter, badCounter } = useCounterStore(state => state.values)
  const all = goodCounter + neutralCounter + badCounter
  const average = all === 0 ? 0 : (goodCounter - badCounter) / all
  const positive = all === 0 ? 0 : (goodCounter / all) * 100
  return (
    <div>
      <h2>statistics</h2>
      <table>
        <tbody>
          <tr><td>good</td><td>{goodCounter}</td></tr>
          <tr><td>neutral</td><td>{neutralCounter}</td></tr>
          <tr><td>bad</td><td>{badCounter}</td></tr>
          <tr><td>all</td><td>{all}</td></tr>
          <tr><td>average</td><td>{average}</td></tr>
          <tr><td>positive</td><td>{positive}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

export default Statistics
