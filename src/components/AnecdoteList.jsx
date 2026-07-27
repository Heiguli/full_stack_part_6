import { useAnecdotes, useAnecdoteActions, useFilter, useNotificationActions } from '../store'

const AnecdotesList = () => {
    const anecdotes = useAnecdotes()
    const { like, deleteAnecdote } = useAnecdoteActions()
    const {setNotification} = useNotificationActions()
    const filter = useFilter()

    const anecdotesToShow = anecdotes.filter(anecdote => {
        return anecdote.content.toLowerCase().includes(filter.toLowerCase())
    })
    const removeAnecdote = async(anecdote) => {
        await deleteAnecdote(anecdote.id)
        setNotification(`anecdote: ${anecdote.content} deleted!`)
    }

    const sortedAnecdotes = anecdotesToShow.toSorted((a,b) => b.votes - a.votes)
    return (
    <div> 
      {sortedAnecdotes.map(anecdote => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => like(anecdote.id)}>vote</button>
            <button onClick={() => removeAnecdote(anecdote)}>delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AnecdotesList


