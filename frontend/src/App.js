import { Component } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import DoctorProfile from './components/DoctorProfile'
import NavBar  from "./components/NavBar";
import DoctorContext from './context/DoctorContext'
import Services from './components/Services';
import ContactPage from './components/ContactPage';

class App extends Component{
  state={
    doctorsData:[]
  }
  componentDidMount(){
    this.getdoctorsData()
  }
  getdoctorsData=()=>(
    fetch("http://localhost:3000/getDoctorsData")
    .then((response) => response.json())
    .then((data) => {
      const updatedData = data.map(each => ({
        id: each.id,
        name: each.name,
        city:each.city,
        specialization: each.specialization,
        availabilityStatus: each.availability_status,
        image: each.image,
        description:each.description,
        availableDays:each.available_days,
        timeSlot:each.time_slot

      }));

      this.setState({doctorsData:updatedData})
    })
    .catch((error) => {
      console.error("Error fetching doctors data:", error);
    })
  )
  render(){
    const {doctorsData}=this.state
  return (
    <Router>
      <DoctorContext.Provider
        value={{
          doctorsData,
        }}
      >
        <NavBar />
        <Routes>
        <Route path="/" element={<LandingPage />} />  
        <Route path="/doctor/:id" element={<DoctorProfile />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<ContactPage />} />   
      </Routes>
      </DoctorContext.Provider>
      
    </Router>
  )
}
}

export default App
