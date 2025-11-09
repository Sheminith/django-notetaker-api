import React, {useState, useEffect} from 'react'
import ListItem from '../components/ListItem'
import AddButton from '../components/AddButton'


function NotesListPage() {
    let [notes, setNotes] = useState([])

    useEffect(() => {
        getNotes()
    }, [])
    
    let getNotes = async () => {
        let response = await fetch('/api/notes/')
        let data = await response.json()
        setNotes(data)
    }

    return (
        <div>
            <h1>Notes</h1>

            {notes.map((note, index) => (
                <ListItem
                    key={index}
                    note={note}
                />
            ))}

            <AddButton />
        </div>
    )
}

export default NotesListPage