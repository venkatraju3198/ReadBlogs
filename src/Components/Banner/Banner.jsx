import React from "react";
import "./Banner.css";

const Banner = () => {
  return (
    <>
      <div className="Banner-class">
        <div className="overlay">
          <h1>Welcome to Blogs Application</h1>
        </div>
        <img
          src="/media/Banner.jpg"
          alt=""
          height="550px"
          width="100%"
          style={{ objectFit: "cover" }}
          loading="lazy"
          decoding="async"
        />
      </div>
    </>
  );
};

export default Banner;
