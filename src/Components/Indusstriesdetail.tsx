import React from "react";
import { Image } from "primereact/image";
import { IoHomeOutline } from "react-icons/io5";
import { useLocation, useParams } from "react-router-dom";
import Industryimg from "../assets/Images/Industryimg.jpg";


import Step1 from "../assets/Images/Step 1.png";
import Step2 from "../assets/Images/Step 2.png";
import Step3 from "../assets/Images/Step 3.png";
import Step4 from "../assets/Images/Step 4.png";


import { ArrowUpRight } from "lucide-react";
import Proplyene from "../assets/Images/Proplyene.png";
import Cartride from "../assets/Images/Cartride.png";
import Lenticules from "../assets/Images/Lenticules.png";
import Hydropholic from "../assets/Images/Hydropholic.png";


import Microbery from "../assets/Images/Microbery.jpg";
import Wine from "../assets/Images/Wine.jpg";
import Sprite from "../assets/Images/Sprite.jpg";
import Beer from "../assets/Images/Beer.jpg"
import Softdrink from "../assets/Images/Softdrink.jpg";
import Water from "../assets/Images/Water.jpg";
import Industriescarosals from "./Industriescarosals";






const Indusstriesdetails = () => {
  const { industryId } = useParams();
  const location = useLocation();
  const industry = location.state;

  // process steps
  const processSteps = [
    { image: Step1, label: "Step 1" },
    { image: Step2, label: "Step 2" },
    { image: Step3, label: "Step 3" },
    { image: Step4, label: "Step 4" },
  ];




const products = [
  { label: "Poly Propylene", image: Proplyene },
  { label: "PES Filter Cartridge", image: Cartride },
  { label: "Lenticules", image: Lenticules },
  { label: "Hydrophobic", image: Hydropholic },
];


const industries = {
  food: [
    { label: "Micro Brewery", image: Microbery },
    { label: "Wine", image: Wine },
    { label: "Sprite", image: Sprite },
    { label: "Beer", image: Beer },
    { label: "Soft Drinks", image: Softdrink },
    { label: "Water", image: Water },
  ],
}

  return (
    <div className="bg-[#F8F9FA]">
  
    

     
      <section className="py-16 px-4 md:px-10 lg:px-20 text-gray-800">
       
        <h2 className="text-2xl md:text-4xl font-medium font-Manrope text-[#000A10] mb-4">
          Wine Industry
        </h2>
        <p className="mb-4 text-xl text-[#1E272C]">
        In winemaking, maintaining the wine’s natural taste, aroma, and brilliance is vital. Selecting the right filtration system is therefore a crucial step. Modern wine filtration solutions not only eliminate impurities but also support microbial stability, helping wineries produce wines that are clear, consistent, and built to last on the shelf.
        </p>
        <p className="mb-10 text-xl text-[#585858]">
        Impurities like tartrate crystals, residual treatments, organic deposits, bacteria, and yeast can negatively affect the quality of wine. A reliable filtration process removes these threats while preserving the wine’s distinct flavor and sensory attributes. From clarification to final bottling, the right filtration approach guarantees consistency, stability, and premium quality.
        </p>

        
        <h3 className="text-2xl md:text-3xl font-semibold text-[#001F2E] mb-10">
          NIRAN’s Solutions for the Wine Filtration Process
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={step.image}
                alt={step.label}
                className="w-24 h-30 object-contain mb-5"
              />
              <p className="text-gray-800 font-medium font-Manrope">{step.label}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-600 mb-14 ">
        NIRAN brings world-class filtration to the Food & Beverage industry, powered by Fleetguard’s 35+ years of expertise. In partnership with Hobra and Clean & Science, we deliver advanced solutions that ensure purity, safety, and consistency in every drop.
        </p>

    

      
        <h3 className="text-2xl md:text-3xl font-semibold text-[#001F2E] mb-6">
          Related Products
        </h3>

       
          <div className="mt-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 right-7 absolute">
              {products.map((item) => (
             
              <div className="h-[230px] w-[340px] rounded-3  bg-white"
              
              key={item.label}></div>
        
            ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 left-7 relative  ">
              {products.map((item) => (
                <div
                  key={item.label}
                  className=" rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 w-[310px] overflow-hidden"
                >
               
                  
                  <div className="relative h-[250px] w-full bg-gradient-to-b from-[#027bbf] via-[#006ba8] to-[#034368] flex justify-center items-center top-4">
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-[160px] object-cover"
                    />
                  </div>
        
           
                  <div className="  bg-white px-5 py-3 mt-3">
                    <h3 className="font-semibold text-base text-gray-900">
                      {item.label}
                    </h3>
                    <div className="bg-[#00669E] text-white rounded-full h-8 w-8 flex items-center justify-center hover:bg-[#004d7a] transition">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
        
        </div>
        
      </section>


<Industriescarosals/>







      
    </div>
  );
};

export default Indusstriesdetails;
