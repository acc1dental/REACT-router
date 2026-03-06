import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Pages/Navbar'
import Hero from './Pages/Hero'
import About from './Pages/About'
import Service from './Pages/Service'
import Footer from './Pages/Footer'

const App = () => {
  return (
  <BrowserRouter>
  <Navbar/>
  {/* <Hero/> */}
  {/* <About/> */}
  {/* <Service/> */}
  <Routes>
    <Route path="/" element={<Hero/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/service" element={<Service/>}/>

  </Routes>
  <Footer/>
  </BrowserRouter>
  )
}

export default App