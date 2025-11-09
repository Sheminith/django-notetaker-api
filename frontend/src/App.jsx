import { useState } from 'react'
import Header from './components/Header/'
import NotesListPage from './pages/NotesListPage'

import { 
  BrowserRouter as Router,
  Route,
  Routes,
} from 'react-router-dom'

import NotePage from './pages/NotePage'

function App() {
  const [count, setCount] = useState(0)

  return (
      <Router>
          <>
              <Header />

              <Routes>
                  <Route
                      path='/'
                      exact
                      Component={NotesListPage}
                  />

                  <Route 
                      path='/notes/:id'
                      Component={NotePage}   
                  />
              </Routes>
          </>
      </Router>
  )
}

export default App
