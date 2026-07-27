import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import useAnecdotes from './hooks/useNotes'
import useNotify from './hooks/useNotify'

const App = () => {
  const {notification} = useNotify()
  const {voteAnecdote, isError, anecdotes, isPending} = useAnecdotes()
  const handleVote = (anecdote) => {
    voteAnecdote(anecdote)
  }

  if (isPending) {
    return <div>loading data...</div>
  }
  if (isError) {
    return <div>anecdote service is not available due to problems in server</div>
  }
  return (
    <div>
      <h3>Anecdote app</h3>

      {notification && <Notification />}
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => handleVote(anecdote)}>vote</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default App