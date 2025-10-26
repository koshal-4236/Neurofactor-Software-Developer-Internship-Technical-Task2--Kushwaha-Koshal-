import React, { useState } from "react";
import "../CSS/ImageCarousel.css";
import h1 from "../assets/h1.jpg";
import italian from "../assets/it.jpg";
import food from "../assets/food.jpg";
import chicken from "../assets/chicken.jpg";
import mutton from "../assets/mutton.jpg";
const specials = [
  { name: "Classic Ribeye Steak", price: "€30", image: h1 },
  { name: "Grilled Salmon", price: "€25", image: italian },
  { name: "Roasted Chicken", price: "€20", image: food },
  { name: "Grill Chicken", price: "€20", image:chicken },
  { name: "Mutton Biryani", price: "€20", image: mutton },
];

export default function SpecialsCarousel() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? specials.length - 1 : prev - 1));

  const nextSlide = () =>
    setCurrent((prev) => (prev === specials.length - 1 ? 0 : prev + 1));

  return (
    <section className="specials-container">
      <p className="section-subtitle">OUR MENU</p>
      <h2 className="section-title">
        Our <span>Specials</span>
      </h2>

      <div className="carousel">
        {specials.map((item, index) => {
          const isActive = index === current;
          const position =
            index === (current - 1 + specials.length) % specials.length
              ? "left"
              : index === (current + 1) % specials.length
              ? "right"
              : "hidden";

          return (
            <div
              key={index}
              className={`card ${isActive ? "active" : position}`}
            >
              <div className="price-badge">{item.price}</div>
              <img src={item.image} alt={item.name} />
              <p className="food-name">{item.name}</p>
            </div>
          );
        })}
      </div>

      <div className="arrows">
        <button onClick={prevSlide}>&#8592;</button>
        <button onClick={nextSlide}>&#8594;</button>
      </div>
    </section>
  );
}
