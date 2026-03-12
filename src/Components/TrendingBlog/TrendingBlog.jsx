import React from "react";
import "./TrendingBlog.css";
import { NavLink } from "react-router-dom";
import OptimizedImage from "../Image/OptimizedImage";

const TrendingBlog = ({ blog }) => {
  let image = "";
  switch (blog.category) {
    case "Travelling":
      image = "Travelling.jpg";
      break;
    case "Programming":
      image = "programming.jpg";
      break;
    case "Cooking":
      image = "cooking.jpg";
      break;
    case "Workouts":
      image = "workout.jpg";
      break;
    case "Health":
      image = "Health.jpg";
      break;
    default:
      image = "Banner.jpg";
      break;
  }

  //   console.log(blog.category, "images", image);

  return (
    <>
      <NavLink to={`/Blogs/Post/${blog.id}`} style={{ textDecoration: "none" }}>
        <div className="card" style={{ width: "17rem" }}>
          <OptimizedImage
            src={`/media/${image}`}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{blog.title}</h5>
            <p className="text-muted">{blog.category}</p>
            <p className="card-text">{blog.previewDescription}</p>
          </div>
        </div>
      </NavLink>
    </>
  );
};

export default TrendingBlog;
