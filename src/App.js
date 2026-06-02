import React from 'react'
import Navbar from './Components/Navbar/NavBar'
import './App.css'
import {trending , tvshows , movies, drama, romance} from './Urls'
import Banner from './Components/Banner/Banner'
import RowPost from './Components/RowPost/RowPost'

function App() {
  return (
    <div>
      <div className="app">
        <Navbar />
        <Banner />
        <RowPost url={trending} title='Trending Now' />
         <RowPost url={tvshows} title='TV Shows'  isSmall/>
        <RowPost url={movies} title='Movies'  isSmall/>
        <RowPost url={drama} title='Drama'  isSmall/>
        <RowPost url={romance} title='Romance'  isSmall/>
       
      </div>
    </div>
  )
}

export default App

