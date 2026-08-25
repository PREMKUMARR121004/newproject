import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import Featured from './Featured'
import Footer from './Footer'




function App() {
   
  return (
    <div className="overflow-x-hidden scroll-smooth" >
       <>
    <Navbar/>
    <Hero/>
    <Featured/>
    <Footer/>
    
    </>

    </div>
   
  )
}

export default App