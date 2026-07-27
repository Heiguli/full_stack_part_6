import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes, createAnecdote, updateAnecdote } from '../requests'
import useNotify from './useNotify'

export const useAnecdotes = () => {
  const {setNotification} = useNotify()
  const queryClient = useQueryClient()

  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: getAnecdotes,
    refetchOnWindowFocus: false,
    retry: false
  })

  const newAnecdoteMutation = useMutation({
    mutationFn: createAnecdote,
    onSuccess: (newAnecdote) => {
      const anecdotes = queryClient.getQueryData(['anecdotes'])
      queryClient.setQueryData(['anecdotes'], anecdotes.concat(newAnecdote))
      setNotification(`Anecdote ${newAnecdote.content} added!`)
      setTimeout(() => {
        setNotification(null)
      }, 5000)
    },
    onError: (error) => {
    setNotification(error.message)
    setTimeout(() => {
      setNotification(null)
    }, 5000)
  }
  })

  const updateAnecdoteMutation = useMutation({
    mutationFn: updateAnecdote,
    onSuccess: (updatedAnecdote) => {
      setNotification(`Anecdote ${updatedAnecdote.content} voted!`)
      setTimeout(() => {
        setNotification(null)
      }, 5000)
      queryClient.invalidateQueries({ queryKey: ['anecdotes'] })

    }
  })

  return {
    anecdotes: result.data,
    isPending: result.isPending,
    isError: result.isError,
    addAnecdote: (content) => newAnecdoteMutation.mutate({ content, votes:0 }),
    voteAnecdote: (anecdote) => updateAnecdoteMutation.mutate({ 
      ...anecdote, votes: anecdote.votes + 1
    }),
  }
}

export default useAnecdotes