import React from 'react';
import '../CSS/Contact.css';


const ContactInfoCard = ({ title, content }) => (
  <div className="contact-card">
    <h3 className="card-title">{title}</h3>
    <p className="card-content">{content}</p>
  </div>
);


const Contact = () => {
  const openingHours = 
`Monday to Saturday
11:00am - 11:30pm
Sunday
12:00pm - 11:00pm`;

  return (
    <section className="contact-section">
      <div className="contact-header">
        <p className="sub-heading">CONNECT WITH US</p>
        <h2 className="main-heading">Contact Us</h2>
      </div>

      <div className="contact-info-container">
        <ContactInfoCard
          title="BOOKING REQUEST"
          content="0161 795 5502"
        />
        <ContactInfoCard
          title="LOCATION"
          content="2 Bury Old Road,
Manchester, M8 9JN"
        />
        <ContactInfoCard
          title="OPENING HOURS"
          content={openingHours}
        />
      </div>
    </section>
  );
};

export default Contact;