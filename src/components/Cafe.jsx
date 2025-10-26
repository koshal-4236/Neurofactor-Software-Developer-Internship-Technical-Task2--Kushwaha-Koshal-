import React from 'react'
import "../CSS/Cafe.css"
function Cafe() {
  return (
    <section  className="booking-section">
    {/* <img src={cafe} alt="cafe"/> */}
     <div className="overlay-content">
        <p className="small-text">BOOKING</p>
        <h1 className="title">
          Private & <br /> Group Dining
        </h1>
        <p className="description">
          At Bavette, we specialize in creating memorable dining experiences,
          whether you're seeking an intimate gathering or a grand celebration.
          Our private and group dining options are designed to meet your unique
          needs with personalized service, exceptional food, and a welcoming
          atmosphere.
        </p>
        <button className="book-btn">BOOK NOW →</button>
      </div>
    
    </section>
  )
}

export default Cafe