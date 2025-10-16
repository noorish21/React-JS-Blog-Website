import React from "react";
import "./catagory.css"; 
import { category } from "./data"; 

export const Category = () => {
  // Use the first image from the category array
  const headerImage = category[0]?.cover;

  return (
    <section
      className="category-header"
      style={{
        backgroundImage: `url(${headerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "120px 20px",
        textAlign: "center",
        color: "#fff",
        position: "relative",
      }}
    >
      {/* Optional overlay for better text visibility */}
      <div className="overlay"></div>

      <div className="category-content">
        <h1>{category[0]?.category}</h1>
        <p>{category[0]?.title}</p>
        <button className="btn-category">Explore Now</button>
      </div>
    </section>
  );
};
