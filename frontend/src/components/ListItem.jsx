import React from 'react'
import { Link } from 'react-router-dom'

const FormatDate = (date) => {
    return new Date(date).toLocaleDateString()
}

const splitTitle = (note) => {
    let title = note.body.split('\n')[0]

    if (title.length > 45) {
        return title.slice(0, 45) + ' ...'
    }

    return title
}

function ListItem({ note }) {
    return (
        <Link to={`/notes/${note.id}`}>
            <h3>{splitTitle(note)}</h3>
            <p>{FormatDate(note.updated)}</p>
        </Link>
    )
}

export default ListItem