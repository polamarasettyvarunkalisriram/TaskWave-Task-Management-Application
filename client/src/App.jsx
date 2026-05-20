import React from 'react'
import Home from './pages/Home'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Mangeruser from './pages/Mangeruser'
import Adduser from './components/Adduser'
import Task from './pages/Task'
import Alltask from './pages/Alltask'
import Edit from './components/Edit'
const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login />}></Route>
          <Route path='/Home' element={<Home />}></Route>
          <Route path='/register' element={<Register/>}></Route>
          <Route path='/Manageuser' element={<Mangeruser/>}></Route>
          <Route path='/adduser' element={<Adduser/>}></Route>
          <Route path='/task' element={<Task/>}></Route>
          <Route path='/alltask' element={<Alltask/>}></Route>
          <Route path='/edit/:id' element={<Edit/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App