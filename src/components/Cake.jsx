import React from "react";
import "../CSS/Cake.css"; 
import Drink from "../assets/Drink.jpg";
import place from "../assets/place.jpg";
import food from "../assets/food.jpg";

const specials = [
  { name: "Drink", image: Drink },
  { name: "Place", image: place },
  { name: "Food", image: food },
];

function Cake() {
  return (
    <section className="cake-section">
      <div className="cake-header">
        <p className="offer-text">WE OFFER</p>
        <h1 className="main-heading">
          Unforgettable <br />
          <span>Dining Experience</span>
        </h1>
      </div>

      {specials.map((item, index) => (
        <div className="cake-content" key={index}>
          <img src={item.image} alt={item.name} className="cake-image" />

          <div className="cake-text">
            <h1>{item.name}</h1>
            <p>
              Bavette was born from a passion for bringing the finest cuts of
              beef to the table, with a commitment to sustainability and premium
              quality. Every dish is a labor of love, crafted by our chefs to
              deliver a memorable experience.
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Cake;
