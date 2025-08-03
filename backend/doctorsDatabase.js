const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./doctorsData.db');

db.serialize(() => {
  db.run(`DROP TABLE IF EXISTS doctors`);

  db.run(`
    CREATE TABLE doctors (
      id INTEGER PRIMARY KEY,
      name TEXT,
      specialization TEXT,
      city TEXT,
      availability_status TEXT,
      image TEXT,
      description TEXT,
      available_days TEXT,
      time_slot TEXT
    )
  `);

  const stmt = db.prepare(`
    INSERT INTO doctors (
      name, specialization, city, availability_status, image,
      description, available_days, time_slot
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const doctors = [
    ["Dr. Jyothi Jana", "Dentist", "Hyderabad", "Available Today", "images/DrJyothiJana.jpg",
      "Dr. Jyothi Jana is one of Hyderabad’s top dental professionals, with over 8 years of experience in cosmetic and restorative dentistry. She specializes in smile design, teeth whitening, and minimally invasive procedures. Patients love her for her calm demeanor and pain-free techniques. Dr. Jyothi regularly attends international dental conferences and incorporates modern tools like digital X-rays and laser treatments into her practice. She also volunteers at dental health camps in rural Telangana.",
      "Every Sunday", "10:00 AM - 12:00 PM"],
    
    ["Dr. Siddhu Kumar", "Cardiologist", "Bangalore", "On Leave", "images/DrSiddhuKumar.jpg",
      "With 15+ years of experience, Dr. Siddhu Kumar is a leading interventional cardiologist in Bangalore. He has performed over 3,000 angioplasties and specializes in managing coronary artery disease, hypertension, and heart failure. His holistic approach combines clinical treatment with lifestyle counseling. Known for his excellent communication and bedside manner, Dr. Siddhu has contributed to multiple research journals and often mentors young cardiologists at major teaching hospitals.",
      "Every Day", "2:00 PM - 4:00 PM"],

    ["Dr. Meera Sharma", "Pediatrician", "Delhi", "Available Today", "images/DrMeeraSharma.jpg",
      "Dr. Meera Sharma is a child health expert with over a decade of pediatric experience in Delhi. She focuses on developmental assessments, immunizations, allergy management, and nutrition counseling for children up to 18 years. Dr. Meera is loved by kids and trusted by parents for her gentle, reassuring approach. She also organizes awareness drives on childhood obesity and runs free health check-up camps for underprivileged children.",
      "Every Saturday", "9:00 AM - 11:00 AM"],

    ["Dr. Rakesh Singh", "Orthopedic", "Mumbai", "Fully Booked", "images/DrRakheshSingh.jpg",
      "Dr. Rakesh Singh is a senior orthopedic surgeon with 12 years of surgical experience in Mumbai. He is an expert in complex fracture management, joint replacement (hip and knee), and sports medicine. Having trained at prestigious institutes in India and Germany, Dr. Rakesh is also a consultant for various sports teams. His post-op recovery plans and rehab coordination have earned him high patient satisfaction and consistent referrals.",
      "Every Friday", "11:00 AM - 1:00 PM"],

    ["Dr. Anjali Verma", "Gynecologist", "Chennai", "Available Today", "images/DrAnjaliVerma.jpg",
      "Based in Chennai, Dr. Anjali Verma brings over 11 years of experience in obstetrics and gynecology. She is known for her expertise in high-risk pregnancies, fertility counseling, PCOS management, and minimally invasive surgeries. Dr. Anjali maintains a strong patient rapport, ensuring women feel safe and informed throughout their healthcare journey. She is also active in adolescent health education and women's wellness programs across Tamil Nadu.",
      "Every Day", "11:00 AM - 1:00 PM"],

    ["Dr. Arjun Das", "Neurologist", "Kolkata", "On Leave", "images/DrArjunDas.jpg",
      "With 14 years of experience, Dr. Arjun Das is a neurologist renowned for his work in epilepsy, stroke management, and neurodegenerative conditions like Parkinson’s and Alzheimer’s. He leads a neurology unit in a leading Kolkata hospital and collaborates on brain research with institutions across India. Known for his precision in diagnosis and long-term care planning, he’s a strong advocate for patient education in neurological care.",
      "Every Thursday", "3:00 PM - 5:00 PM"],

    ["Dr. Sneha Reddy", "Dermatologist", "Pune", "Fully Booked", "images/DrSnehaReddy.jpg",
      "Dr. Sneha Reddy is a top-rated dermatologist in Pune with 9+ years of experience in both clinical and cosmetic dermatology. She treats acne, eczema, pigmentation disorders, and hair loss, and is also popular for aesthetic treatments like chemical peels, Botox, and laser therapy. Dr. Sneha tailors treatments to individual skin types and emphasizes ethical skin care. Her clinic also promotes awareness on skincare in varying climates and pollution-prone regions.",
      "Every Monday", "10:00 AM - 12:00 PM"],

    ["Dr. Rohit Shetty", "ENT Specialist", "Ahmedabad", "Available Today", "images/DrRohitShetty.jpg",
      "Dr. Rohit Shetty is an experienced ENT specialist in Ahmedabad with 7 years in managing sinus issues, hearing loss, and throat infections. He is particularly skilled in endoscopic sinus surgeries and speech disorder treatments. Patients appreciate his clear explanations and efficient diagnosis. He frequently collaborates with audiologists and speech therapists to provide comprehensive ENT care, especially for children and seniors.",
      "Every Day", "10:00 AM - 12:00 PM"],

    ["Dr. Lakshmi Iyer", "Psychiatrist", "Coimbatore", "On Leave", "images/DrLaksmiIyer.jpg",
      "Dr. Lakshmi Iyer is a compassionate psychiatrist in Coimbatore with over a decade of experience in mental health care. She specializes in anxiety disorders, depression, bipolar disorder, and adolescent behavioral therapy. Her approach combines medication, psychotherapy, and lifestyle interventions. Dr. Lakshmi also runs workshops on workplace mental health and emotional resilience, and provides telepsychiatry services for remote regions in Tamil Nadu.",
      "Every Tuesday", "9:00 AM - 11:00 AM"],

    ["Dr. Nikhil Rao", "General Physician", "Vijayawada", "Available Today", "images/DrNikhilRao.jpg",
      "Dr. Nikhil Rao is a skilled general physician in Vijayawada with 6+ years of experience handling fever management, chronic illness, diabetes, and preventive check-ups. He is known for his quick diagnosis and approachable nature. Dr. Nikhil strongly advocates regular health screenings and immunizations, and runs awareness sessions in schools and workplaces on hygiene, nutrition, and seasonal illness prevention.",
      "Every Day", "9:00 AM - 11:00 AM"]
  ];

  doctors.forEach(doc => stmt.run(...doc));
  stmt.finalize();
});

db.close();
