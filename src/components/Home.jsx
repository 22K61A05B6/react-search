import React from 'react'
import DoctorCard from './DoctorCard'
function Home() {
  return (
    <div>
      <h1>All Doctors (Home page)</h1>
      <DoctorCard 
         name="ram" 
         specialization="cardio"
         gender="male"/>
      <DoctorCard 
         name="sita" 
         specialization="general physician"
         gender="male"/>
       <DoctorCard 
         name="gita" 
         specialization="kidney"
         gender="female"/>
    </div>
  )
}
export default Home