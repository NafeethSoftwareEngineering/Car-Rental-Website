import React from "react";
import { MdArrowOutward } from "react-icons/md";


function Revolution_Card({ item }) {
  return (
    <div className="revo-card">
      <div className="img-box">
        <img src={item.img} alt="" />
      </div>

      <div className="info">
        <h2 className="revo-title">{item.name}</h2>
        <p className="subTitle">{item.desc}</p>
      </div>

      <div className="rev-button">
        <a className="btn">
          Read more <MdArrowOutward  className="rev-icon"/>
        </a>
      </div>
    </div>
  );
}

export default Revolution_Card;
