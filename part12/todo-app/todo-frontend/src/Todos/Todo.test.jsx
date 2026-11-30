import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import '@testing-library/jest-dom'
import Todo from './Todo'

describe('<Todo />', () => {
  it('renders todo text and not-done status', () => {
    const todo = { text: 'Test todo component', done: false }
    render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={vi.fn()} />)

    expect(screen.getByText('Test todo component')).toBeInTheDocument()
    expect(screen.getByText('This todo is not done')).toBeInTheDocument()
  })

  it('calls completeTodo and deleteTodo when buttons are clicked', () => {
    const todo = { text: 'Clickable todo', done: false }
    const deleteTodo = vi.fn()
    const completeTodo = vi.fn()

    render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={completeTodo} />)

    fireEvent.click(screen.getByText('Set as done'))
    expect(completeTodo).toHaveBeenCalledWith(todo)

    fireEvent.click(screen.getByText('Delete'))
    expect(deleteTodo).toHaveBeenCalledWith(todo)
  })
})
