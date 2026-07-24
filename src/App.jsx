import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import AddDoctor from './components/AddDoctor'
import Patients from './components/Patients'
export default function App() {
  return (

    <div>
      <Navbar/>
      {/* <AddDoctor/>
      <Home/> */}
      <Patients/>
      
    </div>
  )
}