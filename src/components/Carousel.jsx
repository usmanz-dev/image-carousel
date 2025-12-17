import React, { useState } from "react";

const images = [
  "https://images.pexels.com/photos/32542488/pexels-photo-32542488.jpeg",
  "https://images.pexels.com/photos/32542560/pexels-photo-32542560.jpeg",
  "https://images.pexels.com/photos/32542526/pexels-photo-32542526.jpeg",
  "https://images.pexels.com/photos/32542489/pexels-photo-32542489.jpeg",
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      
      <button
        onClick={prevSlide}
        className="p-3 bg-blue-600 hover:bg-blue-400 hover:text-white rounded-lg cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5L8.25 12l7.5-7.5"
          />
        </svg>
      </button>

      <div className="mx-6 flex justify-center w-[70%]">
        <img
          src={images[current]}
          alt="carousel"
          className="w-full  object-cover rounded-xl shadow-lg"
        />
      </div>

      <button
        onClick={nextSlide}
        className="p-3 bg-blue-600 hover:bg-blue-400 hover:text-white rounded-lg cursor-pointer"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-6 h-6"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5L15.75 12l-7.5 7.5"
          />
        </svg>
      </button>

    </div>
  );
};

export default Carousel;
