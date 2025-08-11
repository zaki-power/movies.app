import { useState } from 'react'
import Header from './component/header'
import MoviesList from './component/moviesList.jsx'
import '../../css/App.css'

function App() {

  return (
    <>
      <Header/>
      <MoviesList/>
    </>
  )
}

export default App
