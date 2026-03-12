import React from "react";

const OptimizedImage = ({ src, alt, className }) => {
  return (
    <>
      <img
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
      />
    </>
  );
};

export default OptimizedImage;
