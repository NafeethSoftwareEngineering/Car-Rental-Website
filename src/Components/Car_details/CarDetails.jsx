import "./CarDetails.css";
import data from "../../assets/data";
import CarDetailsCard from "../Cards/Car_Details_Card";
import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";

function CarDetails() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false, 
      distance: "80px", 
      duration: 1600, 
      easing: "ease-in-out",
      opacity: 0, 
    });

    sr.reveal(".card", {
      origin: "bottom", 
      interval: 250, 
      delay: 200,
    });

    return () => sr.destroy();
  }, []);
  return (
    <section className="listings" id="listings">
      <div className="grid">
        {data.map((item) => {
          return <CarDetailsCard key={item.id} item={item} />;
        })}
      </div>
    </section>
  );
}

export default CarDetails;
