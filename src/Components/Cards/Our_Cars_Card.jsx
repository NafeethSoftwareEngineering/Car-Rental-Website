import React from "react";
import { CiHeart } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";

const OurCarsCard = ({ item }) => {
  return (
    <div className="card">
      <div className="img-box">
        <img src={item.img} alt="" />
        <span className="heart">
          <CiHeart />
        </span>
      </div>

      <div className="info">
        <h3 className="title">{item.name}</h3>
        <div className="ourCars-button">
          <a className="btn">
            Shop now <IoIosArrowRoundForward className="shop-icon" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default OurCarsCard;
