import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './componets/Navbar'
import AboutUs from './componets/AboutUs'
import Service from './componets/Service'
import Pricing from './componets/Pricing'
import Contact from './componets/Contect'


const App = () => {
  return (
   
<>
   <Navbar/>

   

   <AboutUs/>
   <Service/>
   <Pricing />
   <Contact/>


   </>
  )
}

export default App


