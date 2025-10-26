import React from "react";
import "../CSS/OurMenu.css";
import cake from "../assets/ca.jpg";
import coffe from "../assets/co.jpg";
import italian from "../assets/it.jpg";
const specials = [
  {
    name: "Italian Dishes",
    image: italian,
  },
  {
    name: "French Cuisine",
    image: cake,
  },
  {
    name: "Coffe's",
    image: coffe,
  },
];

function OurMenu() {
  return (
    <section>
      <div className="menu-header">
        <p>EXPLORE MENU</p>
        <h1>Our Menu</h1>
      </div>

      <div className="menu-container">
        {specials.map((item, index) => (
          <div key={index} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-image" />

            <div className="overlay">
              <p className="food-name">{item.name}</p>
              <a href="#" className="view-link">
                VIEW MENU
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default OurMenu;
