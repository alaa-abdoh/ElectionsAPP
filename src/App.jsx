import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Landing from './components/Landing'
import Calculate from './components/Calculate'
import Footer from './components/Footer'

function App() {
  

  return (
    <>
      <Header/>
      <Landing/>
      <Calculate/>
      <Footer/>
    </>
  )
}

export default App