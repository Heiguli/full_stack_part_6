
import { useEffect } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdotesList from './components/AnecdoteList'
import Filter from './components/Filter'
import { useAnecdoteActions } from './store'
import Notification from './components/Notification'
import {useNotification } from './store'

const App = () => {
  const { initialize } = useAnecdoteActions()
  const notification = useNotification()
  useEffect(() => {
    initialize()
  }, [initialize])

  return (
    <div>
      <h2>Anecdotes</h2>
      {notification && <Notification />}
      <Filter />
      <AnecdotesList />
      <AnecdoteForm />

    </div>
  )
}

export default App