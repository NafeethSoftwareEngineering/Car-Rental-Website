import React from "react";
import "./Title.css";

function Title({ title, subTitle }) {
  return (
    <div className="titles">
      <h2>{title}</h2>
      <div className="bar"></div>
      <p>{subTitle}</p>
    </div>
  );
}

export default Title;
