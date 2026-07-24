import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function Patients() {
    const [PatientsList, setPatientsList] = useState([])
    const [searchTerm, setSearchTerm] = useState("")

    useEffect(() => {
        console.log("patients")
        fetchPatients()
    }, [])
    async function fetchPatients() {
        await axios.get("https://doc-back1.onrender.com/patients").then((res) => {
            console.log(res.data)
            setPatientsList(res.data)
        })
    }
    const filteredList = PatientsList.filter((i) => {
        return i.name.toLowerCase().includes(searchTerm.toLowerCase())
    })
    console.log(filteredList)
    let dataList = searchTerm ? filteredList : PatientsList

    return (
        <div>
            <div>
                <input type="text" placeholder='Enter a name to search' onChange={(e) => setSearchTerm(e.target.value)} />
            </div>

            {
                searchTerm && filteredList.length == 0 ? (
                    <p> no data found </p>
                ) : (
                    <div>
                        {
                            dataList.map((i) => (
                                <div key={i.id}>
                                    <p><b>Name</b>:{i.name} </p>
                                    <p> Age:{i.age} </p>
                                    <p> Weight:{i.weight} </p>
                                    <p> Gender:{i.gender} </p>
                                    <p> Disease:{i.disease} </p>
                                    <p> Doctor Name:{i.doctor.name} </p>
                                    <p> Specialization:{i.specialization} </p>
                                </div>
                            ))
                        }
                    </div>
                )
            } </div>
    )
}