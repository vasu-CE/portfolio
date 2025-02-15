import React, { useEffect, useState } from 'react'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
// import { Contact } from './components/Contact'
import Contact from './components/Contact'
import EducationSection from './components/Education'

function App() {
  
  return (
    <div>
      {/* <About/> */}
      <Navbar/>
      <div className='ml-[27vw]'>
        <Hero/>
        <Projects />
        <EducationSection />
        <Skills />
        <Contact />
      </div>
      
    </div>
  )
}

export default App