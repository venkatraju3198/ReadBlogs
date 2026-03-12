import React from "react";
import Login from "./Pages/Login/Login.jsx";
import Register from "./Pages/Register/Register.jsx";
import Home from "./Pages/Home/Home.jsx";
import Navbar from "./Components/Navbar/Navbar.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import CategoryRelated from "./Pages/CategoryRelated/CategoryRelated.jsx";
import DedicatedCategoryBlog from "./Pages/DedicatedBlog/DedicatedCategoryBlog.jsx";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

const App = () => {
  const location = useLocation();

  const noNavFooter = ["/Login", "/Register"];

  const showNavFooter = !noNavFooter.includes(location.pathname);
  return (
    <>
      {showNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="Login" element={<Login />} />
        <Route path="Register" element={<Register />} />

        <Route path="/Blogs/Post/:id" element={<DedicatedCategoryBlog />} />
        <Route path="/Blogs/:category" element={<CategoryRelated />} />
      </Routes>
      {showNavFooter && <Footer />}
      {/* <Login />
      {/* <Register /> */}
      {/* <Navbar /> */}
      {/* <Home /> */}
      {/* <CategoryRelated /> */}
      {/* <DedicatedCategoryBlog /> */}
      {/* <Footer />  */}
    </>
  );
};

export default App;
