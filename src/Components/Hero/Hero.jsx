import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import "./Hero.css";
import { IoIosArrowRoundForward } from "react-icons/io";

function Hero() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "60px",
      duration: 1600, 
      easing: "ease-in-out",
    });

    sr.reveal(".hero-content h1", {
      origin: "left",
      delay: 300,
    });

    sr.reveal(".hero-content p", {
      origin: "right",
      delay: 700,
    });

    sr.reveal(".hero-btn", {
      origin: "bottom",
      delay: 1100,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <h1>
          Book a Car Near <br />
          You and Drive in Minutes
        </h1>
        <p>
          Sleek and reliable, this car model blends modern design with smooth
          performance. Built for comfort and efficiency, it’s perfect for both
          city drives and long journeys.
        </p>
        <div className="hero-btn">
          <a className="btn">
            Shop now
            <IoIosArrowRoundForward className="shop-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
