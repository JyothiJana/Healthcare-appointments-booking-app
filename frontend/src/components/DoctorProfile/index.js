import React, { useState } from 'react'
import './index.css'
import { useParams } from 'react-router-dom'
import DoctorContext from '../../context/DoctorContext'

const DoctorProfile = () => {
  const { id } = useParams()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <DoctorContext.Consumer>
      {value => {
        const { doctorsData } = value
        const doctor = doctorsData.find(doc => doc.id === parseInt(id))

        if (!doctor) {
          return <p>Loading doctor profile...</p>
        }

        return (
          <div className="doctor-profile-container">
            <div className="doctor-profile">
              <img
                src={`http://localhost:3000/${doctor.image}`}
                alt={doctor.name}
                className="doctor-profile-image"
              />
              <div className="doctor-profile-details">
                <h2 className='doctor-name'>{doctor.name}</h2>
                <p className='doctor-specialization'><strong>Specialization:</strong> {doctor.specialization}</p>
                <p className='doctor-availability'><strong>Availability:</strong> {doctor.availabilityStatus}</p>
                <p className='doctor-city'><strong>City:</strong> {doctor.city}</p>
                <p className='doctor-available-days'><strong>Available Days: </strong>{doctor.availableDays}</p>
                <p className='doctor-timeSlot'><strong>Time Slots: </strong>{doctor.timeSlot}</p>
                <p className='doctor-description'>{doctor.description}</p>
              </div>
            </div>
            <div className="button-container">
              <button className="button" onClick={openModal}>Book Your Slot Now</button>
            </div>

            {isModalOpen && (
              <div className="modal-overlay">
                <div className="modal-content">
                  <h2>Book an Appointment</h2>
                  <form className="booking-form" onSubmit={(e) => {
                    e.preventDefault()
                    alert(`Slot booked for ${userName} with ${doctor.name}`)
                    closeModal()
                  }}>
                    <label>Name:</label>
                    <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} required />

                    <label>Email:</label>
                    <input type="email" value={userEmail} onChange={(e) => setUserEmail(e.target.value)} required />

                    <label>Date:</label>
                    <input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} required />

                    <label>Time Slot:</label>
                    <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} required>
                      <option value="">Select Time</option>
                      <option>{doctor.timeSlot}</option>
                    </select>

                    <label>Doctor:</label>
                    <select disabled>
                      <option>{doctor.name}</option>
                    </select>

                    <div className="modal-actions">
                      <button type="submit">Book An Appointment</button>
                      <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )
      }}
    </DoctorContext.Consumer>
  )
}

export default DoctorProfile
