import React, { useState, useEffect } from "react";
import { SLIDER_IMAGES } from "../data/products";

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % SLIDER_IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-lg shadow-xl">
      {SLIDER_IMAGES.map((image, index) => (
        <img
          key={image.id}
          src={image.src}
          alt={image.alt}
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
};

//메인 홈페이지에 들어갔을때 상품 목록 아래에 큰 컨테이너로 상품 이미지들이 시간에 따라 변화하면서 보여주는 페이지
export default ImageSlider;
