import React, { useState } from "react";
import { Image } from "primereact/image";
import { IoHomeOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

import Industryimg from "../assets/Images/Industryimg.jpg";
import Microbery from "../assets/Images/Microbery.jpg";
import Wine from "../assets/Images/Wine.jpg";
import Sprite from "../assets/Images/Sprite.jpg";
import Beer from "../assets/Images/Beer.jpg"
import Softdrink from "../assets/Images/Softdrink.jpg";
import Water from "../assets/Images/Water.jpg";
import { RiHome2Line } from "react-icons/ri";

const IndustriesSection = () => {
  const [activeTab, setActiveTab] = useState("food");
  const navigate = useNavigate();

  const industries = {
    food: [
      { label: "Micro Brewery", image: Microbery },
      { label: "Wine", image: Wine },
      { label: "Sprite", image: Sprite },
      { label: "Beer", image: Beer },
      { label: "Soft Drinks", image: Softdrink },
      { label: "Water", image: Water },
    ],
    pharma: [
      {
        label: "Laboratory",
        image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e",
      },
      {
        label: "Medicine",
        image: "https://images.unsplash.com/photo-1580281657521-0a72b5a0c5b3",
      },
      {
        label: "Syringes",
        image: "https://images.unsplash.com/photo-1580281657521-0a72b5a0c5b3?auto=format",
      },
    ],
  };

  return (
    <div>
      
      <section className="relative w-full h-[400px] md:h-[380px] overflow-hidden">
        <Image
          src={Industryimg}
          alt="Industry Background"
          className="absolute inset-0 w-full h-full background-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#001F2E]/90 via-[#001F2E]/60 to-transparent z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white top-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 uppercase">INDUSTRY</h2>
          <div className="flex items-center space-x-2 text-gray-300 ">
                            <RiHome2Line className="text-[#74bbe4] w-5 h-5" />
                            <p className="text-md md:text-base text-gray-300"> / Industry </p>
                          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-12 md:px-16 text-center font-Manrope mt-3">
        {/* <h1 className="text-2xl md:text-4xl font-[500] text-gray-900 mb-8">Industries</h2> */}

        <h1 className="text-4xl md:text-4xl font-Manrope font-[550] text-center tracking-wide  leading-tight mb-8 text-black">
        Industries
      </h1>
        <div className="flex justify-center mb-10 gap-4">
          <button
            onClick={() => setActiveTab("food")} 
            className={` px-5 py-3 font-Manrope rounded-md font-[450] tracking-[2%] text-sm  uppercase ${
              activeTab === "food"
                ? "bg-[#00669E] text-white"
                : "bg-gray-100 text-black hover:bg-gray-200"
            }`}
          >
            FOOD & BEVERAGES
          </button>
          <button
            onClick={() => setActiveTab("pharma")}
            className={`px-5 py-2  font-Manrope rounded-md font-[550] tracking-[2%] text-sm  uppercase ${
              activeTab === "pharma"
                ? "bg-[#00669E] text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-200"
            }`}
          >
            PHARMACEUTICALS
          </button>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 w-full">
          {industries[activeTab].map((item) => (
            <div
              key={item.label}
              onClick={() =>
                navigate(`/industries/${item.label.toLowerCase().replace(/\s+/g, "-")}`, {
                  state: item,
                })
              }
              className="relative rounded-xl overflow-hidden shadow-md group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-[450px] object-cover transition-transform duration-300 group-hover:scale-105"
              />

             
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F2E]/80 via-transparent to-transparent transition-all duration-300 group-hover:from-[#001F2E]/100"></div>

              <div className="absolute bottom-4 left-4 text-white text-lg font-semibold">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default IndustriesSection;
