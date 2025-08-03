import React, { useState } from "react";
import "./index.css";
import doctorIllustration from '../../assets/doctorIllustration.png';
import DoctorCard from '../DoctorCard'
import DoctorContext from "../../context/DoctorContext";

const LandingPage=()=> {
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  return (
    <DoctorContext.Consumer>
      {value=>{
        const {doctorsData}=value
        setFilteredDoctors(doctorsData)
        const handleSearch = () => {
        const results = doctorsData.filter(
          (doctor) =>
            doctor.name.toLowerCase().includes(name.toLowerCase()) &&
            doctor.specialization.toLowerCase().includes(specialization.toLowerCase())
        );
        setFilteredDoctors(results);
      };
        return(
          <div className="landing-page-container">
            <section className="hero">
              <div className="hero-text">
                <h1>A Better Life Starts with a Beautiful Smile</h1>
                <p>Find trusted doctors and book appointments in just a few clicks.</p>
                <div className="search-box">
                  <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                  
                  />
                  <input
                    type="text"
                    placeholder="Specialization"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                  />
                  <button onClick={handleSearch}>Search</button>
                </div>
              </div>
              <img src={doctorIllustration} alt="Doctor illustration" className="doctor-illustration-image" />
            </section>

          {/* DOCTORS SECTION */}
          <section className="doctors" id="doctors">
            <h2>Our Top Doctors</h2>
            <div className="doctor-grid">
              {filteredDoctors.length > 0 ? (
                <div className="doctor-grid">
                  {filteredDoctors.map(doctor => (
                    <DoctorCard doctor={doctor} key={doctor.id} />
                  ))}
                </div>
              ) : (
                <p>No doctors found.</p>
              )}
            </div>
          </section>

          {/* FOOTER */}
          <footer>
            <p>&copy; 2025 DocBooking. All Rights Reserved.</p>
          </footer>
        </div>
            )
          }}
        </DoctorContext.Consumer>
        
      );
}

export default LandingPage;