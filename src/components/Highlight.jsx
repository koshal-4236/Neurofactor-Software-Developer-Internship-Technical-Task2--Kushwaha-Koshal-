import React from "react";
import "../CSS/Higllight.css"; 
import cake from "../assets/ca.jpg";
import h1 from "../assets/h1.jpg";
import italian from "../assets/it.jpg";
import food from "../assets/food.jpg";
const specials = [
  {
    name: "Chocolate Cake",
    price: "€30",
    image: cake,
  },
  {
    name: "Grilled Pasta",
    price: "€25",
    image: italian,
  },
  {
    name: "Roasted Chicken",
    price: "€20",
    image: h1,
  },
  {
    name: "Grill Chicken",
    price: "€20",
    image: food,
  },
];

function Highlight() {
  return (
    <section className="highlight-section">
      <div className="highlight-header">
        <p className="subtitle">OUR TOP PICKUPS</p>
        <h1 className="title">Monthly Highlights</h1>
      </div>

 
      <div className="highlight-grid">
        {specials.map((item, index) => (
          <div className="highlight-card" key={index}>
            <img src={item.image} alt={item.name} className="highlight-img" />
            <div className="highlight-overlay">
              <p className="highlight-name">{item.name}</p>
              <p className="highlight-price">{item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Highlight;
