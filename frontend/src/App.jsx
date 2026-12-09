import { useState } from 'react'
import './App.css'
import { Routes, Route } from 'react-router'
import Login from './components/Login'
import Landing from './components/Landing'
import Home from './components/Home'
import Register from './components/Register'

function App() {

  return (
    <div>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
        <Route path='/register' element={<Register />} />
      </Routes>
    </div>
  )
}

export default App
