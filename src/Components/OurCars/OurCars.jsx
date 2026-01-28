import React from "react";
import OurCarsCard from "../Cards/Our_Cars_Card";
import car from "../../assets/carData";
import "./OurCars.css";

function OurCars() {
  return (
    <section className="ourcars" id="ourCars">
      <div className="grid">
        {car.map((item) => {
          return <OurCarsCard key={item.id} item={item} />;
        })}
      </div>
    </section>
  );
}

export default OurCars;
