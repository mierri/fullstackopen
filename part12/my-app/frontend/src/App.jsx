import { useEffect } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'
import { useAnecdoteActions } from './store'

const App = () => {
  const { setAnecdotes } = useAnecdoteActions()

  useEffect(() => {
    const fetchAnecdotes = async () => {
      const baseUrl = import.meta.env.VITE_BACKEND_URL || '/api'
      const response = await fetch(`${baseUrl}/anecdotes`)
      const data = await response.json()
      setAnecdotes(data)
    }
    fetchAnecdotes()
  }, [setAnecdotes])

  return (
    <div>
      <h2>Anecdotes</h2>
      <Notification />
      <Filter />
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App
