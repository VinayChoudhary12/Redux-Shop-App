import React from 'react'
import { Route,Router } from 'react-router-dom'
import Navbar from './Components/Navbar'
import { Routes } from 'react-router-dom'
import Home from './pages/Home'
import Card from './pages/Card'

const App = () => {
  return (
    <div>
      <Navbar></Navbar>

     <Routes>
    <Route path="/" element={<Home></Home>}></Route>
    <Route path="/Card" element={<Card></Card>}></Route>
     </Routes>

    </div>
  )
}

export default App;
