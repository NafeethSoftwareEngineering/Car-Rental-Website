import React, { useEffect } from "react";
import ScrollReveal from "scrollreveal";
import gallery from "../../assets/gallery";
import "./Gallery.css";

function Gallery() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "60px",
      duration: 1600,
      easing: "ease-in-out",
    });

    sr.reveal(".img-box", {
      origin: "bottom",
      interval: 200,
      delay: 200,
    });

    return () => sr.destroy();
  }, []);

  return (
    <section className="gallery" id="gallery">
      {gallery.map((item, index) => {
        return (
          <div className="img-box" key={index}>
            <img src={item.img} alt="car" className="item-img" />
          </div>
        );
      })}
    </section>
  );
}

export default Gallery;
