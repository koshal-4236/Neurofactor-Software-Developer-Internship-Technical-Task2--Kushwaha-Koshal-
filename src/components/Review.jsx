import React, { useState } from "react";
import "../CSS/Review.css";
import male from "../assets/male.jpeg";
import female from "../assets/female.jpeg"
const StarRating = ({ rating }) => (
  <div className="star-rating">
    {[...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? "star filled" : "star"}>&#9733;</span>
    ))}
  </div>
);

const ReviewCard = ({ avatar, name, time, rating, reviewText }) => (
  <div className="review-card">
    <div className="reviewer-info">
      <img src={avatar} alt={name} className="reviewer-avatar" />
      <div>
        <h3>{name}</h3>
        <p className="review-time">{time}</p>
      </div>
    </div>
    <StarRating rating={rating} />
    <p className="review-text">{reviewText}</p>
  </div>
);

function Review() {
  const reviews = [
    {
      avatar: male,
      name: "Anna Mathew",
      time: "1 day ago",
      rating: 5,
      reviewText:
        "Bavette delivers an unforgettable steak experience! The food, service, and ambiance are second to none.",
    },
    {
      avatar: female,
      name: "Gerrin Tom",
      time: "2 days ago",
      rating: 5,
      reviewText:
        "We booked private dining for our anniversary, and everything was perfect. The steak was melt-in-your-mouth delicious!",
    },
    {
      avatar: male,
      name: "Mery Elza",
      time: "3 days ago",
      rating: 5,
      reviewText:
        "Best steak I’ve ever had! The truffle fries were to die for. Highly recommend!",
    },
    {
      avatar: female,
      name: "Kevin Roy",
      time: "4 days ago",
      rating: 4,
      reviewText: "Really good food and amazing ambiance. Will come back soon!",
    },
    {
      avatar: male,
      name: "Lina Rose",
      time: "5 days ago",
      rating: 5,
      reviewText:
        "Loved the vibe and presentation. Staff were so friendly and welcoming.",
    },
  ];

  const [index, setIndex] = useState(0);
  const visibleReviews = reviews.slice(index, index + 3);

  const next = () => {
    if (index + 3 < reviews.length) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  return (
    <section className="reviews-section">
      <div className="reviews-header">
        <p className="reviews-sub-heading">REVIEWS</p>
        <h2 className="reviews-main-heading">Hear Our Guests</h2>
      </div>

      <div className="reviews-container">
        {visibleReviews.map((r, i) => (
          <ReviewCard key={i} {...r} />
        ))}
      </div>

      <div className="reviews-navigation">
        <button className="nav-button" onClick={prev} disabled={index === 0}>
          &larr;
        </button>
        <button className="nav-button" onClick={next} disabled={index + 3 >= reviews.length}>
          &rarr;
        </button>
      </div>
    </section>
  );
}

export default Review;
