import React, { useState } from 'react'
import axios from 'axios'
function AddDoctor() {
  const [name, setName] = useState("")
  const [gender, setGender] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [salary, setSalary] = useState(0)
  const [age, setAge] = useState(0)
  function handleSubmit() {
    let newDoctor = {
      name, gender, age, salary, specialization
    }
    console.log("New Doctor", newDoctor)
    axios.post("https://doc-back1.onrender.com/doctor", newDoctor)
      .then((res) => {
        console.log("Respoinse from backend:", res)
      })
    setGender("")
    setName("")
    setSalary("")
    setAge("")
    setSpecialization("")

  }
  return (
    <div className='container'>
      <input
        type="text"
        value={name}
        placeholder='Enter doctor name'
        onChange={(e) => setName(e.target.value)} /> <br />
      <input
        type="text"
        value={gender}
        placeholder="Enter doctor's gender"
        onChange={(e) => setGender(e.target.value)} /> <br />
      <input
        type="text"
        value={specialization}
        placeholder="Enter specialization"
        onChange={(e) => setSpecialization(e.target.value)} /> <br />
      <input
        type="text"
        value={salary}
        placeholder="Enter salary"
        onChange={(e) => setSalary(e.target.value)} /> <br />
      <input
        type="text"
        value={age}
        placeholder="Enter doctor's age"
        onChange={(e) => setAge(e.target.value)} /> <br />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}
export default AddDoctor