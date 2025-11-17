
import React from "react";


import { useLocation, useParams } from "react-router-dom";
import { Image } from "primereact/image";
import Industryimg from "../assets/Images/Industryimg.jpg";
import { IoHomeOutline } from "react-icons/io5";
import Indusstriesdetail from "../Components/Indusstriesdetail";
import { RiHome2Line } from "react-icons/ri";
import Industriescarosals from "../Components/Industriescarosals";
import { ArrowUpRight } from "lucide-react";



import Step1 from "../assets/Images/Step 1.png";
import Step2 from "../assets/Images/Step 2.png";
import Step3 from "../assets/Images/Step 3.png";
import Step4 from "../assets/Images/Step 4.png";


import Proplyene from "../assets/Images/Proplyene.png";
import Cartride from "../assets/Images/Cartride.png";
import Lenticules from "../assets/Images/Lenticules.png";
import Hydropholic from "../assets/Images/Hydropholic.png";


import Microbery from "../assets/Images/Microbery.jpg";
import Wine from "../assets/Images/Wine.jpg";
import Sprite from "../assets/Images/Sprite.jpg";
import Beer from "../assets/Images/Beer.jpg";
import Softdrink from "../assets/Images/Softdrink.jpg";
import Water from "../assets/Images/Water.jpg";

import Faqsection from "../Components/Faqsection"





const Indusstriesdetails = () => {

  // process steps
  const processSteps = [
    { image: Step1, label: "Step 1" },
    { image: Step2, label: "Step 2" },
    { image: Step3, label: "Step 3" },
    { image: Step4, label: "Step 4" },
    { image: Step3, label: "Step 5" },
    { image: Step4, label: "Step 6" },
    { image: Step1, label: "Step 7" },
    { image: Step2, label: "Step 8" },
    { image: Step3, label: "Step 9" },
    { image: Step4, label: "Step 10" },
    { image: Step3, label: "Step 11" },
    { image: Step4, label: "Step 12" },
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

const location = useLocation();
const lastSegment = location.pathname.split("/").filter(Boolean).pop();

  const formattedSegment = lastSegment
    .split("-")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");


return (
    <div>
       <section className="relative w-full h-[30px] md:h-[300px] overflow-hidden">

<img
        src={Industryimg}
        alt="Industry Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

    
      <div className="absolute inset-0 bg-gradient-to-r from-[#001F2E]/90 via-[#001F2E]/60 to-transparent z-10" />

  
      <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white bottom-9">
        <h2 className="text-3xl md:text-[30px] font-Manrope font-light mb-2 uppercase">Wine Industry </h2>
          <div className="flex items-center space-x-2 text-gray-300 ">
                                <RiHome2Line className="text-[#0483CB] w-5 h-5" />
                                <p className="text-[20px] font-Manrope font-medium text-[#0483CB] md:text-base">/ Industry</p>
                                <p className="text-[15px] font-Manrope font-medium  md:text-base">/ {formattedSegment}</p>
                              </div>
      </div>
    </section>

 <div className="bg-[#F8F9FA]">


     
      <section className="py-16 px-4 md:px-8 lg:px-18 text-gray-800 bg-[#F1F1F1] ">
       
        <p className="text-[25px] md:text-[38px] tracking- font-[590] font-Manrope text-[#000A10] mt-">
          Wine Industry
        </p>
        <p className="mb-4 text-[16px] font-Manrope font-medium text-[#000A10] mt-1 leading-9">
        In winemaking, maintaining the wine’s natural taste, aroma, and brilliance is vital. Selecting the right filtration system is therefore a crucial step. Modern wine filtration solutions not only eliminate impurities but also support microbial stability, helping wineries produce wines that are clear, consistent, and built to last on the shelf.
        </p>
        <p className="mb-10 text-[16px] leading-9 text-[#585858]">
        Impurities like tartrate crystals, residual treatments, organic deposits, bacteria, and yeast can negatively affect the quality of wine. A reliable filtration process removes these threats while preserving the wine’s distinct flavor and sensory attributes. From clarification to final bottling, the right filtration approach guarantees consistency, stability, and premium quality.
        </p>

        
        <h1 className="text-2xl md:text-4xl font-semibold font-Manrope text-[#000A10] mb-12">
          NIRAN’s Solutions for the Wine Filtration Process
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-6">
          {processSteps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow-md p-4 flex flex-col items-center text-center hover:shadow-lg transition-shadow duration-300"
            >
              <img
                src={step.image}
                alt={step.label}
                className="w-40 h-18 object-contain mb-7"
              />
              <p className="text-gray-800 font-medium text-[13px] font-Manrope  ">{step.label}</p>
            </div>
          ))}
        </div>

        <p className=" font-Manrope text-[16px] leading-7 text-[#585858] mt-12 ">
        NIRAN brings world-class filtration to the Food & Beverage industry, powered by Fleetguard’s 35+ years of expertise. In partnership with Hobra and Clean & Science, we deliver advanced solutions that ensure purity, safety, and consistency in every drop.
        </p>

        </section>

      <section className="py-16 px-4 md:px-10 lg:px-20">
        <h1 className="text-2xl md:text-4xl font-semibold text-[#001F2E] mb-6">
          Related Products
        </h1>

       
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

    <Faqsection/>
    </div>
  );
};

export default Indusstriesdetails;
