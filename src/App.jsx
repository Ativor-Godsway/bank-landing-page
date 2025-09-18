import { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Ariticles from './components/Articles'
import Footer from './components/Footer'


function App() {

  return (
    <main >
      <Header/>
      <Home/>
      <About/>
      <Ariticles/>
      <Footer/>
    </main>
  )
}

export default App
