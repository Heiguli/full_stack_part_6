import { describe, it, expect, beforeEach, vi,afterEach } from 'vitest'
import { renderHook, act,render, screen,cleanup  } from '@testing-library/react'
import AnecdotesList from './components/AnecdoteList'
import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useFilter, useAnecdoteActions } from './store'
import '@testing-library/jest-dom/vitest'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  }
}))


afterEach(() => {
  cleanup()
})

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  it('initialize loads anecdotes from service', async () => {
    const mockAnecdotes = [{content: 'Test', id: 1, votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual(mockAnecdotes)
  })

it('like adds votes', async () => {
  const anecdote = { content: 'Test', id: 1, votes: 0 }
  useAnecdoteStore.setState({ anecdotes: [anecdote] })
  anecdoteService.update.mockResolvedValue({ ...anecdote, votes: 1 })

  const { result } = renderHook(() => useAnecdoteActions())

  await act(async () => {
    await result.current.like(anecdote.id)
  })

  const { result: anecdotesResult } = renderHook(() => useAnecdotes())
  expect(anecdotesResult.current[0].votes).toBe(1)
})
it('anecdotes are displayed sorted by votes', () => {
  useAnecdoteStore.setState({
    anecdotes: [
      { content: 'few votes', id: 1, votes: 2 },
      { content: 'most votes', id: 2, votes: 10 },
      { content: 'no votes', id: 3, votes: 0 }
    ],
    filter: ''
  })

  render(<AnecdotesList />)

  const contents = screen.getAllByText(/votes$/).map(el => el.textContent)

  expect(contents[0]).toContain('most votes')
  expect(contents[1]).toContain('few votes')
  expect(contents[2]).toContain('no votes')
})
it('filtered anecdotes are shown correctly', () => {
  useAnecdoteStore.setState({
    anecdotes: [
      { content: 'apple pie', id: 1, votes: 0 },
      { content: 'banana bread', id: 2, votes: 0 }
    ],
    filter: 'apple'
  })

  render(<AnecdotesList />)

  expect(screen.getByText('apple pie')).toBeInTheDocument()
  expect(screen.queryByText('banana bread')).not.toBeInTheDocument()
})
})