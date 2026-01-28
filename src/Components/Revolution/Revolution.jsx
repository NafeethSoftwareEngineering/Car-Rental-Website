import React, { useEffect } from "react";
import revo from "../../assets/revo";
import "./Revolution.css";
import ScrollReveal from "scrollreveal";
import Revolution_Card from "../Cards/Revolution_Card";

function Revolution() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "80px",
      duration: 1800,
      easing: "ease-in-out",
      opacity: 0,
    });

    sr.reveal(".revolution .revo-card", {
      origin: "bottom",
      interval: 250,
      delay: 200,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="revolution" id="revolution">
      <div className="grid">
        {revo.map((item) => {
          return <Revolution_Card key={item.id} item={item} />;
        })}
      </div>
    </section>
  );
}

export default Revolution;
