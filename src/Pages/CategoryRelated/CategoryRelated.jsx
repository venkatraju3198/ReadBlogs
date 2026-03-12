import React, { useEffect, useState } from "react";
import Banner from "../../Components/Banner/Banner.jsx";
import TrendingBlog from "../../Components/TrendingBlog/TrendingBlog.jsx";

import blogs from "../../Utils/Mockdata.js";
import { useParams } from "react-router-dom";

const CategoryRelated = () => {
  const [currentCategory, setCurrentCategory] = useState("Programming");

  const { category } = useParams();

  useEffect(() => {
    if (category) {
      setCurrentCategory(category);
    }
  }, []);
  return (
    <div>
      <Banner />
      <div className="my-2">
        <h2>{currentCategory}</h2>
        <div className="Trending-section d-flex justify-content-between flex-wrap row-gap-2">
          {blogs.map((blog) => {
            return (
              blog.category == currentCategory && (
                <TrendingBlog key={blog.id} blog={blog}></TrendingBlog>
              )
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryRelated;
