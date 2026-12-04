import React from 'react'
import './App.css'
import Navebar from './component/Navebar'
import Home from './component/Home'
import About from './component/About'
import Footer from './component/Footer'
import Project from './component/Project'
import Skill from './component/skill'
import Contact from './component/Contact'

export default function App() {
  return (
    <>
    

    <Navebar/>
    <Home/>
    <About/>
    <Project/>
     <Skill/>
     <Contact/>
    <Footer/>
   
    </>
  )
}