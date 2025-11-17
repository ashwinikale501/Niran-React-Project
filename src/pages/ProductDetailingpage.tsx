// import React from 'react'

// import { FaDownload } from "react-icons/fa";
// import Propleneimg from "../assets/Images/Propleneimg.png"; 




// function ProductDetailingpage() {

//     const ProductSection = () => {
//         // Thumbnail images (you can replace these with actual images)
//         const thumbnails = Array(6).fill(Propleneimg);






//   return (
//     <div>
//          <section className="bg-gray-50 px-6 md:px-16 py-12 flex flex-col md:flex-row items-center justify-center gap-10">
//       {/* Left Side: Main Image and Thumbnails */}
//       <div className="bg-white rounded-xl shadow-sm p-4 w-full md:w-1/2">
//         <div className="flex justify-center items-center">
//           <img
//             src={Propleneimg}
//             alt="Poly Propylene Filter"
//             className="max-h-[300px] object-contain"
//           />
//         </div>

//         {/* Thumbnails */}
//         <div className="flex justify-center gap-4 mt-6">
//           {thumbnails.map((thumb, index) => (
//             <div
//               key={index}
//               className="w-12 h-12 border rounded-md flex items-center justify-center cursor-pointer hover:border-[#0C8CE9] transition"
//             >
//               <img src={thumb} alt="Thumbnail" className="w-10 h-10 object-contain opacity-60 hover:opacity-100" />
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Right Side: Text Content */}
//       <div className="w-full md:w-1/2 text-gray-800">
//         <h2 className="text-3xl md:text-4xl font-semibold font-Manrope mb-4 text-[#0F172A]">
//           Poly Propylene
//         </h2>

//         <p className="text-gray-600 mb-4 leading-relaxed">
//           NIRAN offers high-performance polypropylene (PP) filters designed for reliable, cost-effective, and contamination-free filtration across diverse industries.
//         </p>

//         <p className="text-gray-600 mb-6 leading-relaxed">
//           Built with 100% virgin polypropylene media, these filters provide excellent chemical compatibility, high dirt-holding capacity, and consistent particle retention. Ideal for food, beverage, pharmaceutical, and water applications, NIRAN’s PP filters ensure purity, stability, and long service life in every filtration process.
//         </p>

//         {/* Download Button */}
//         <button className="flex items-center gap-2 bg-[#F53D3D] text-white font-semibold px-5 py-2 rounded-lg hover:bg-[#d83131] transition">
//           <FaDownload /> Download Brochure
//         </button>

//         {/* Contact Info */}
//         <p className="text-gray-600 text-sm mt-4">
//           Any questions? Please feel free to reach us at{" "}
//           <span className="text-[#0C8CE9] font-medium cursor-pointer">
//             +91 25555 65555
//           </span>
//         </p>
//       </div>
//     </section>





//     </div>
//   )
// }

// export default ProductDetailingpage;
import React from "react";
import { useParams } from "react-router-dom";
import { FaDownload } from "react-icons/fa";
import Proplyene from "../assets/Images/Proplyene.png";
import { BiSolidFilePdf } from "react-icons/bi";

import { FaBuilding, FaBolt, FaCheckCircle } from "react-icons/fa";
import { MdWaterDrop } from "react-icons/md";
import { GiChemicalDrop } from "react-icons/gi";
import { PiCertificateBold } from "react-icons/pi";


interface SpecItem {
  label: string;
  value: string;
}


const ProductDetailingPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>(); // 👈 dynamic param

  const thumbnails = Array(6).fill(Proplyene);





  const features: Feature[] = [
    { icon: <PiCertificateBold className="text-[#0C8CE9] text-3xl" />, title: "Absolute Grade" },
    { icon: <MdWaterDrop className="text-[#0C8CE9] text-3xl" />, title: "High Flow Rate" },
    { icon: <GiChemicalDrop className="text-[#0C8CE9] text-3xl" />, title: "Good Chemical Compatibility" },
    { icon: <FaBuilding className="text-[#0C8CE9] text-3xl" />, title: "Manufactured In Clean Room" },
    { icon: <FaBolt className="text-[#0C8CE9] text-3xl" />, title: "Thermal Welding" },
    { icon: <FaCheckCircle className="text-[#0C8CE9] text-3xl" />, title: "100% Polypropylene" },
  ];
  


  const specs: SpecItem[] = [
    {
      label: "Material",
      value: "Filter Media Polypropylene Support, Drain",
    },
    {
      label: "Dimensions",
      value:
        'Outer Diameter - 69mm (2.7") | Length - 10”, 20”, 30” and 40” | Filtration Area - 0.7m² / 10” Cartridge',
    },
    {
      label: "Removal Rating",
      value: "0.2, 0.45, 1, 3, 5, 10, 25, 50 µm",
    },
    {
      label: "Operating Conditions",
      value:
        "Max differential pressure - 2.1 bar (30psid) / 80°C | 5.0 bar (70psid) / 20°C Max Operating Temperature - 80°C at 2.1 bar (30psid)",
    },
  ];
  

  return (
    <div>
    <section className="bg-[#F6F6F6] px-6 md:px-20 py-12 flex flex-col md:flex-row items-center justify-center gap-10 mt-20">
     
      <div className="bg-white rounded-xl shadow-sm p-4 w-full md:w-1/2">
        <div className="flex justify-center items-center">
          <img
            src={Proplyene}
            alt={productId}
            className="max-h-[450px] object-contain"
          />
        </div>

        <div className="flex justify-center gap-4 mt-6">
          {thumbnails.map((thumb, index) => (
            <div
              key={index}
              className="w-20 h-20 bg-[#F6F6F6] rounded-md flex items-center justify-center cursor-pointer hover:border-[#0C8CE9] transition"
            >
              <img
                src={thumb}
                alt="Thumbnail"
                className="w-17 h-17 object-contain opacity-60 hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>

   
      <div className="w-full md:w-1/2 text-gray-800">
        <h2 className="text-3xl md:text-4xl font-light font-Manrope mb-4 text-[#0F172A] capitalize">
          {productId?.replace(/-/g, " ")}
        </h2>

        <p className="text-gray-600 mb-4 font-Manrope text-xl leading-relaxed">
        NIRAN offers high-performance polypropylene (PP) filters designed for reliable, cost-effective, and contamination- free filtration across diverse industries.
        </p>

        <p className="text-gray-600 mb-6 text-xl leading-relaxed">
        Built with 100% virgin polypropylene media, these filters provide excellent chemical compatibility, high dirt-holding capacity, and consistent particle retention. Ideal for food, beverage, pharmaceutical, and water applications, NIRAN's PP filters ensure purity, stability, and long service life in every filtration process.
        </p>

        <button className="flex items-center gap-2 bg-[#FFFFFF] text-black font-medium  text-lg font-Poppins px-5 py-2 rounded-lg hover:bg-[#d83131] transition">
        
          <BiSolidFilePdf className="w-6 h-6 ]" />  Download Brochure
        </button>

        <p className="text-gray-600 text-md mt-4">
          Any questions? Please reach us at{" "}
          <span className="text-[#2E81AE] font-medium cursor-pointer"> 
            +91 25555 65555
          </span>
        </p>
      </div>
    </section>

<section className="bg-[#F6F6F6] py-16 px-6 md:px-20 font-Manrope">

<h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] mb-10">
  Features & Benefits
</h2>


<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map((feature, index) => (
    <div
      key={index}
      className="bg-gray-50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 p-8 flex flex-col items-center text-center"
    >
      <div className="bg-[#E8F2FA] w-16 h-16 rounded-full flex items-center justify-center mb-4">
        {feature.icon}
      </div>
      <h3 className="text-gray-800 font-medium text-lg">{feature.title}</h3>
    </div>
  ))}
</div>
</section>



<section className="bg-[#F6F6F6] py-16 px-6 md:px-22 font-Manrope">
      <h2 className="text-2xl md:text-3xl font-semibold text-[#0F172A] mb-10">
        Specification
      </h2>

      <div className="space-y-4 w-full">
  {specs.map((spec, index) => (
    <div
      key={index}
      className="bg-white rounded-full flex flex-col sm:flex-row items-start sm:items-center shadow-sm px-4 sm:px-6 py-4 sm:py-3"
    >
     
      <div
  className="bg-[#00669E] text-white rounded-full text-sm font-semibold 
             flex items-center 
             w-[180px] h-[45px] 
             pl-[8px]  
             mb-2 sm:mb-0 md:mr-6 shrink-0"
>
  {spec.label}
</div>


     
      <p className="text-gray-800 text-sm sm:text-base leading-relaxed sm:flex-1">
        {spec.value}
      </p>
    </div>
  ))}
</div>

    </section>

</div>

  );
};

export default ProductDetailingPage;
