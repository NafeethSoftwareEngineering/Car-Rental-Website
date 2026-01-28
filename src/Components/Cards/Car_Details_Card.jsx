import React from "react";
import { CiHeart } from "react-icons/ci";

function CarDetailsCard({ item }) {
  
  return (
    <div className="card">
      <div className="img-box">
        <img src={item.img} alt="" />
        <span className="heart">
          <CiHeart />
        </span>
      </div>

      <div className="info">
        <h3 className="title">{item.title}</h3>
        <p className="desc">{item.desc}</p>
        <span className="price">{item.price}</span>
      </div>
    </div>
  );
}

export default CarDetailsCard;
