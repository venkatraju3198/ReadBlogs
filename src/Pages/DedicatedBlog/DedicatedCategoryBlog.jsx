import React from "react";
import Banner from "../../Components/Banner/Banner";
import blogs from "../../Utils/Mockdata";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const DedicatedCategoryBlog = () => {
  const { id } = useParams();
  // console.log("Line 9 ", id);
  // const [blog1, setBlog] = useState(id);

  const blogData = blogs.filter((blog) => {
    return blog.id == id;
  })[0];

  // useEffect(() => {
  //   if (id) {
  //     setBlog(id);
  //   }
  // }, []);
  if (!blogData) return <p>Loading...</p>;

  console.log(blogData);
  return (
    <div>
      <Banner />
      <h1>{blogData.title}</h1>
      <h6>{blogData.category}</h6>
      <p>{blogData.content}</p>
    </div>
  );
};

export default DedicatedCategoryBlog;
