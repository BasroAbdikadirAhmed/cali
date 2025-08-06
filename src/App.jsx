import { useState } from 'react'
import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import About from './Components/About'
import Contact from './Components/Contact'
// import Basra from './Components/Navbar'
import Basra from './Components/Basra'
import Footer from './Components/Footer'
import Index from './Components/Index'

function App() {
  return <div>
<div>
  <Basra/>
<Home/>
<About/>
<Contact/>


</div>

{ <Routes>
  <Route path='/' element ={<Home/>}/>
  <Route path = '/about' element = {<About/>}/>
  /<Route path='/contact' element={<Contact/>}/> 
  <Route path='basra' element={<Basra/>}/>
</Routes> }

<Footer/>
  </div>
}

export default App
