
import { create } from 'zustand'
import anecdoteService from './services/anecdotes'
import anecdotes from './services/anecdotes'

const anecdotesAtStart = [
  'If it hurts, do it more often',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.'
]

const getId = () => (100000 * Math.random()).toFixed(0)

const asObject = anecdote => ({
  content: anecdote,
  id: getId(),
  votes: 0
})

const useAnecdoteStore = create((set, get) => ({
  anecdotes: [],
  filter: '',
  actions: {
    like: async (id) => {
      const anecdote = get().anecdotes.find(a => a.id === id)
      const updated = await anecdoteService.update(
        id, {...anecdote, votes: anecdote.votes + 1} 
      )
    set(state => ({
      anecdotes: state.anecdotes.map(anecdote => anecdote.id === id ? updated : anecdote)
      }))
    useNotiStore.getState().actions.setNotification(`you voted '${updated.content}'`)
    },
    add: async (content) => {
      const newAnecdote = await anecdoteService.createNew(content)
      set(state => ({anecdotes: [...state.anecdotes, newAnecdote]}))
    },
    setFilter: value => set(() => ({ filter: value })),
    initialize: async () => {
      const anecdotes = await anecdoteService.getAll()      
      set(() => ({ anecdotes }))
    },
    deleteAnecdote: async (id) => {
      const deleteAnec = await anecdoteService.remove(id)
      set(state => ({
        anecdotes: state.anecdotes.filter(anecdote => anecdote.id !== id)
      }))
    }
  },
  
}))

const useNotiStore = create((set) => ({
  notification: null,
  actions: {
  setNotification: (value) => {
    set({ notification: value })
    setTimeout(() => {
      set({ notification: null })
    }, 5000)
  }
  }
}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdoteActions = () => useAnecdoteStore((state) => state.actions)
export const useFilter = () => useAnecdoteStore(state => state.filter)
export const useNotification = () => useNotiStore(state => state.notification)
export const useNotificationActions = () => useNotiStore((state) => state.actions)
export default useAnecdoteStore
