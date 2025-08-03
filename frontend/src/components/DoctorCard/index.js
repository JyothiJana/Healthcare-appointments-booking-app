import React from 'react'
import { Link } from 'react-router-dom'
import './index.css'

const DoctorCard = ({ doctor }) => {
  const { id,name, specialization, availabilityStatus, image } = doctor
  const availabilityColor = {
    "Available Today": "green",
    "Fully Booked": "red",
    "On Leave": "gray"
  }

  return (
    <Link to={`/doctor/${id}`} className="doctor-link">
      <div className="doctor-card">
        <img src={`http://localhost:3000/${image}`} alt={name} className="doctor-image"/>
      
        <div className="doctor-details">
          <h3 className="doctor-name">{name}</h3>
          <p className="doctor-specialization">{specialization}</p>
          <p
            className="doctor-availability"
            style={{ color: availabilityColor[availabilityStatus] }}
          >
            {availabilityStatus}
          </p>
        </div>
      </div>

    </Link>
    
  )
}

export default DoctorCard
