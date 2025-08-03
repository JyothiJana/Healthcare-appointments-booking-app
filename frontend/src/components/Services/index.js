import React from 'react';
import './index.css';

import generalImg from '../../assets/services/general.jpg';
import dentalImg from '../../assets/services/dental.jpg';
import pediatricImg from '../../assets/services/pediatric.jpg';
import cardioImg from '../../assets/services/cardiology.jpg';
import gynoImg from '../../assets/services/gyno.jpg';
import dermaImg from '../../assets/services/dermatology.jpg';

const Services = () => {
  const services = [
    {
      title: 'General Check-up',
      description: 'Regular health exams help identify issues early and keep you healthy.',
      image: generalImg
    },
    {
      title: 'Dental Care',
      description: 'Teeth cleaning, fillings, and smile makeovers by certified dentists.',
      image: dentalImg
    },
    {
      title: 'Pediatrics',
      description: 'Compassionate care and vaccinations for children of all ages.',
      image: pediatricImg
    },
    {
      title: 'Cardiology',
      description: 'Heart screenings, ECGs, and long-term cardiovascular care.',
      image: cardioImg
    },
    {
      title: 'Gynecology',
      description: "Women's health, pregnancy care, PCOS management, and more.",
      image: gynoImg
    },
    {
      title: 'Dermatology',
      description: 'Expert skincare for acne, pigmentation, hair loss, and aesthetics.',
      image: dermaImg
    },
  ];

  return (
    <div className="services-page">
      <h2 className="services-title">Our Medical Services</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} className="service-image" />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
