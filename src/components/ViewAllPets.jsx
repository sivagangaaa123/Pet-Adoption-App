
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import NavigationBar from './NavigationBar'

const ViewAllPets = () => {
    const [data,changeData]=useState([])
    const fetchData =  () =>{
        axios
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json").then(
(Response) => {
                 changeData(Response.data)
}
        ).catch()
    }
    useEffect(
   () =>{
        fetchData()
    },[]
   )
  return (
    <div>
<NavigationBar/>
          <h1><center>View All Pets</center></h1>
          <div className="container">
              <div className="row">
               <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                 <div className="row">
                    {data.map(
                         (value,index) => {
                            return(
                                <div className="col col-12 col-sm-6 col-md-4 col-lg-4 col-xl-4 col-xxl-4">
                                    <div className="card">
                                <img src={value.image}
                                    alt={value.pet}
                                        className="card-img-top"
                                        style={{ height: "250px", objectFit: "cover" }}/>  
                                        <div className="card-body">
                                        <h5 className="card-title">Pets</h5>
                                        <p className="card-text">
                                            <strong>Pet Name:</strong>{value.petName}<br />
                                            <strong>Species:</strong> {value.species} <br />
                                            <strong>Breed:</strong> {value.breed} <br />
                                            <strong>Age:</strong>{value.age}<br />
                                            <strong>Gender:</strong>{value.gender} <br />
                                            <strong>Adoption Fee:</strong> {value.adoptionFee}<br /></p>
                                        <button className="btn btn-primary">View Details</button>
                                        </div>
                                    </div>

                                    </div>
                            )}
                        )
                    }
              </div>
            </div>
         </div>
    </div>
    </div>)
}


export default ViewAllPets

