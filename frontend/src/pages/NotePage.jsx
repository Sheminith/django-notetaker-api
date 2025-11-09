import React, { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

function NotePage() {
    const {id} = useParams()

    const [note, setNote] = useState(null)

    useEffect(() => {
        getNote()
    }, [id])

    // get note
    const getNote = async () => {
        if (id !== 'new') {
            const response = await fetch(`/api/notes/${id}/`)
            const data = await response.json()
            setNote(data)
        }
    }

    // create note
    const createNote = async () => {
        if (id === 'new') {
            await fetch('/api/create_note/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(note)
            })
            history.back('/')
        }
    }

    // update note
    const updateNote = async () => {
        await fetch(`/api/notes/${id}/update/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(note)
        })
    }

    const handleSubmit = () => {
        if (id !== 'new' && note.body === '') {
            deleteNote()

        } else if (id !== 'new') {
            updateNote()
            history.back('/')

        }
    }

    // delete note
    const deleteNote = async () => {
        await fetch(`/api/notes/${id}/delete`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        })
        history.back('/')
    }
    
    return (
        <div>
            <button onClick={handleSubmit}>Go back</button>

            <br />
            <br />

            <textarea
                onChange={
                    (e) => {setNote({...note, 'body':e.target.value})}
                }
                value={note?.body} 
            />

            <br />
            <br />

            {id !== 'new' ? (
                <button onClick={deleteNote}>Delete</button>
            ): (
                <button onClick={createNote}>Done</button>
            )}
        </div>
    )
}

export default NotePage