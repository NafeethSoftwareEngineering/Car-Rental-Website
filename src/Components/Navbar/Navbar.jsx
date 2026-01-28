import logo from "../../assets/car.png";
import { FiMenu } from "react-icons/fi";
import ScrollReveal from "scrollreveal";
import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { IoIosClose } from "react-icons/io";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "40px",
      duration: 900,
      easing: "ease-out",
    });

    sr.reveal(".logo", {
      origin: "left",
      delay: 200,
    });

    sr.reveal(".nav-link li", {
      origin: "top",
      interval: 120,
      delay: 300,
    });

    sr.reveal(".login-btn", {
      origin: "right",
      delay: 400,
    });

    sr.reveal(".menu-btn", {
      scale: 0.8,
      delay: 500,
    });

    return () => sr.destroy();
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="" srcset="" className="logo-img" />
        <span className="logo-text">Auto Car</span>
      </div>

      <ul className={`nav-link  ${open ? "active" : ""}`}>
        <li onClick={() => scrollToSection("hero")}>
          <a>Home</a>
        </li>

        <li onClick={() => scrollToSection("ourCars")}>
          <a>Our Cars</a>
        </li>

        <li onClick={() => scrollToSection("revolution")}>
          <a>Revolution</a>
        </li>

        <li onClick={() => scrollToSection("feedback")}>
          <a>Feedback</a>
        </li>

        <li onClick={() => scrollToSection("gallery")}>
          <a>Gallery</a>
        </li>

        <span className="close-btn">
          <IoIosClose className="close-button" onClick={() => setOpen(false)} />
        </span>
      </ul>

      {/* Button */}
      <div className="button">
        <button className="login-btn">Login Here</button>
      </div>

      <div className="menu-btn">
        <FiMenu className="menu-btn-icon" onClick={() => setOpen(!open)} />
      </div>
    </nav>
  );
}

export default Navbar;
