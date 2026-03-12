import React from "react";
import Banner from "../../Components/Banner/Banner.jsx";
import TrendingBlog from "../../Components/TrendingBlog/TrendingBlog.jsx";
import { NavLink } from "react-router-dom";
import blogs from "../../Utils/Mockdata.js";
import OptimizedImage from "../../Components/Image/OptimizedImage.jsx";

const Home = () => {
  return (
    <div>
      <Banner />
      <div className="my-2">
        <h1>Read Blogs from</h1>

        <div className="Read-Blogs d-flex justify-content-between">
          <NavLink to={"/Blogs/Programming"} style={{ textDecoration: "none" }}>
            <div className="card" style={{ width: "18rem" }}>
              <OptimizedImage
                src="/media/programming.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Programming</h5>
              </div>
            </div>
          </NavLink>
          <NavLink to={"/Blogs/Travelling"} style={{ textDecoration: "none" }}>
            <div className="card" style={{ width: "18rem" }}>
              <OptimizedImage
                src="/media/Travelling.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Travelling</h5>
              </div>
            </div>
          </NavLink>
          <NavLink to={"/Blogs/Workouts"} style={{ textDecoration: "none" }}>
            <div className="card" style={{ width: "18rem" }}>
              <OptimizedImage
                src="/media/workout.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Workouts</h5>
              </div>
            </div>
          </NavLink>
          <NavLink to={"/Blogs/Health"} style={{ textDecoration: "none" }}>
            <div className="card" style={{ width: "18rem" }}>
              <OptimizedImage
                src="/media/Health.jpg"
                className="card-img-top"
                alt="..."
              />
              <div className="card-body">
                <h5 className="card-title">Health</h5>
              </div>
            </div>
          </NavLink>
        </div>
      </div>
      <div>
        <h1>Trending Blogs</h1>
        <div className="Trending-section d-flex justify-content-between flex-wrap row-gap-2">
          {blogs.map((blog) => {
            return <TrendingBlog key={blog.id} blog={blog}></TrendingBlog>;
          })}
        </div>
      </div>
    </div>
  );
};

export default Home;
