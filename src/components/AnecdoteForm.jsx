import { useAnecdotes, useAnecdoteActions } from '../store'
import {useNotificationActions} from '../store'

    const AnecdoteForm = () => {
        const {setNotification} = useNotificationActions()
        const { add } = useAnecdoteActions()
        const addAnecdote = async(e) => {
            e.preventDefault()
            const content = e.target.anecdote.value
            await add(content)
            setNotification(`added anecdote: ${content}!`)
            e.target.anecdote.value = ''
        }

        return (
            <div>
                <h2>create new</h2>
                <form onSubmit={addAnecdote}>
                    <input name="anecdote" />
                    <button type="submit">create</button>
                </form>
            </div>
            )
    

 
    }

    

    export default AnecdoteForm
