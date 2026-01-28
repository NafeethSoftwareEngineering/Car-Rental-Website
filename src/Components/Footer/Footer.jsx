import React, { useEffect } from "react";
import { CiLocationOn } from "react-icons/ci";
import { CiMobile1 } from "react-icons/ci";
import ScrollReveal from "scrollreveal";
import { RiContactsBook2Line } from "react-icons/ri";
import logo from "../../assets/car.png";
import "./Footer.css";

function Footer() {
  useEffect(() => {
    const sr = ScrollReveal({
      reset: false,
      distance: "60px",
      duration: 1600,
      easing: "ease-in-out",
    });

    sr.reveal(".footer-brand", {
      origin: "left",
      delay: 300,
    });

    sr.reveal(".footer-section", {
      origin: "bottom",
      interval: 200,
      delay: 700,
    });

    sr.reveal(".footer-bottom", {
      origin: "top",
      delay: 1100,
    });

    return () => sr.destroy();
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Footer-Logo */}
        <div className="footer-brand">
          <div className="logo">
            <img src={logo} alt="" srcset="" className="logo-img" />
            <span className="logo-text">Auto Car</span>
          </div>

          <p className="footer-desc">
            The car offers a perfect balance of performance, comfort, and modern
            design. It features a powerful engine that delivers smooth
            acceleration and reliable handling.
          </p>
        </div>

        {/* Company */}
        <div className="footer-section">
          <h2 className="footer-title">Company</h2>
          <ul className="footer-section-link">
            <li>
              <a>Home</a>
            </li>

            <li>
              <a>Our Cars</a>
            </li>

            <li>
              <a>Revolution</a>
            </li>

            <li>
              <a>Feedback</a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <ul className="contact-list">
            <li className="contact-item">
              <span className="contact-icon">
                <CiLocationOn />
              </span>
              <span>123 Colombo Matara-01 Road</span>
            </li>
            <li className="contact-item">
              <span className="contact-icon">
                <CiMobile1 />
              </span>
              <span>+94 76 025 6464</span>
            </li>
            <li className="contact-item">
              <span className="contact-icon">
                <RiContactsBook2Line />
              </span>
              <span>Autocar@gmail.com</span>
            </li>
          </ul>
        </div>
      </div>
      {/* Footer-contact */}
      <div className="footer-bottom">
        <p className="copyright">© 2024 Auto Car. All rights reserved.</p>
        <p className="credits">Designed with in Sri lanka by TechoWeb.</p>
      </div>
    </footer>
  );
}

export default Footer;
