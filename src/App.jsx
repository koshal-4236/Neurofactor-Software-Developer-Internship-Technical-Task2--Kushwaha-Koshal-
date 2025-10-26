import { useState } from 'react'
import ImageCarousel from "./components/ImageCarousel"
import OurMenu from './components/OurMenu'
import Cafe from './components/Cafe'
import Highlight from './components/Highlight'
import Cake from './components/Cake'
import Navbar from './components/Navbar'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Follow from './components/Follow'
import Review from './components/Review'
import './App.css'

function App() {
  

  return (
    <>
    <Navbar/>
    <OurMenu/>
    <Cake/>
    <ImageCarousel/>
    <Highlight/>
    <Cafe/>
     <Review/>
    <Follow/>
    <Contact/>
    <Footer/>
   
    </>
  )
}

export default App
