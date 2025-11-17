
import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Beer from "../assets/Images/Beer.jpg"
import Microbery from"../assets/Images/Microbery.jpg"
import Wine from"../assets/Images/Wine.jpg"
import Sprite from"../assets/Images/Sprite.jpg"
import Softdrink from"../assets/Images/Softdrink.jpg"
import Water from"../assets/Images/Water.jpg"


const industriesData = [
  { label: "Food & Beverages", image: Microbery },
  { label: "Pharmaceuticals", image: Wine },
  { label: "Automotive", image:Sprite  },
  { label: "Construction", image: Beer },
  { label: "Healthcare", image: Softdrink },
  { label: "Healthcare", image: Water },
];

const IndustriesSection = ({ industries = industriesData }) => {
  const sliderRef = useRef(null);
  const [direction, setDirection] = useState("right");

  const settings = {
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

 
  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;
      direction === "right"
        ? sliderRef.current.slickNext()
        : sliderRef.current.slickPrev();
    }, 2500);

    const reverseTimer = setInterval(() => {
      setDirection((prev) => (prev === "right" ? "left" : "right"));
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(reverseTimer);
    };
  }, [direction]);

  return (
    <section className="bg-[#F1F1F1] py-12 ">
      
      <h1 className="  py-10 px-4 md:px-10 lg:px-20    text-4xl md:text-4xl font-Manrope font-semibold  leading-tight mb-9 text-black">
     Other   Industries
      </h1>



      
      <Slider ref={sliderRef} {...settings}>
        {industries.map((item, index) => (
          <div key={index} className="px-2">
            <div className="relative group overflow-hidden rounded-xl shadow-md">
          
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-[420px] object-cover transition-transform duration-300 group-hover:scale-105 text-5xl"
              />

           
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F2E]/90 via-[#001F2E]/60 to-transparent"></div>

          
              <div className="absolute bottom-5 left-5 text-white text-lg font-Manrope font-medium z-10">
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </Slider>

      
    
     
    </section>
  );
};

export default IndustriesSection;
