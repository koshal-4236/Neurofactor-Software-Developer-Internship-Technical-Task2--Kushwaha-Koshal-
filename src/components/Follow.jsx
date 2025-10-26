import React from 'react';
import cake from "../assets/cake.jpg";
import '../CSS/Follow.css';
import { FaInstagram } from "react-icons/fa6";
import cakee from "../assets/ca.jpg";
import h1 from "../assets/h1.jpg";
import italian from "../assets/it.jpg";
import food from "../assets/food.jpg";
import cafe from "../assets/place.jpg";
import drink from "../assets/Drink.jpg";
import co from "../assets/co.jpg";
import coffe from "../assets/coffe.jpg";
const specials = [
  { name: "cake", image: cakee },
  { name: "grilled", image: h1 },
  { name: "place", image: cafe },
  { name: "italian", image: italian },
  { name: "Drink", image: drink },
  { name: "food", image: food},
  { name: "co", image: co },
  { name: "coffe", image: coffe },
];

function Follow() {
  return (
    <section className="follow-container">
      <div className="follow-header">
        <div>
        <p>Gallery</p>
        <h1>Follow Us</h1>
        </div>
        <div>
            
        <button><span>< FaInstagram/></span>CHECK OUT OUR INSTAGRAM</button>
        </div>
      </div>

      <div className="gallery">
        {specials.map((item, index) => (
          <div key={index}  className="gallery-item">
            <img src={item.image} alt={item.name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Follow;
