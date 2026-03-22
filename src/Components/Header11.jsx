import React from "react";
import "./Header11.css";

const Header11 = ({ data3 }) => {
  return (
    <div className="header11-column">  

      <h4>{data3.title}</h4>

      {data3.links.map((link, index) => (
        <p key={index}>{link}</p>
      ))}

    </div>
  );
};

export default Header11;