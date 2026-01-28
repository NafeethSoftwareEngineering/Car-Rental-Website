import React, { useState, useEffect } from "react";
import "./Feedback.css";
import feedback from "../../assets/feedback";
import ScrollReveal from "scrollreveal";

const Feedback = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % feedback.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [feedback.length]);

  useEffect(() => {
    ScrollReveal().reveal(".feedback-card", {
      origin: "bottom",
      distance: "60px",
      duration: 1800,
      easing: "ease-in-out",
      opacity: 0,
      reset: false,
      delay: 200,
    });
  }, []);

  return (
    <section className="feedback" id="feedback">
      <div className="feedback-card">
        <div className="personal">
          <img src={feedback[current].img} alt={feedback[current].name} />
          <h2>{feedback[current].name}</h2>
        </div>

        <p className="feedback-desc">{feedback[current].desc}</p>
      </div>

      <div className="dots">
        {feedback.map((_, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Feedback;
