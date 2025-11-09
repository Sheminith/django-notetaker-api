import React from 'react'
import { Link } from 'react-router-dom'

function AddButton() {
  return (
    <Link to='/notes/new'>Create Note</Link>
  )
}

export default AddButton