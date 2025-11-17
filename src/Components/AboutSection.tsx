// import React from "react";
// import { FaArrowRight } from "react-icons/fa";
// import { FaBullseye, FaFilter } from "react-icons/fa";
// import Group from'../assets/Images/Group.jpg'
// import Labtest from'../assets/Images/Labtest.jpg'
// import { Image } from 'primereact/image';
// import Person1 from '../assets/Images/Person1.png'
// import Person2 from '../assets/Images/person2.png'
// import Person3 from '../assets/Images/Person3.png'
// import { RiArrowRightUpFill } from "react-icons/ri";
// export default function AboutSection() {
//   return (
//     <section className="bg-[#F1F1F1] px-6 py-16 md:px-12 lg:px-20">
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        
        
//       <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

//   <div className="grid gap-4 justify-items-center">
//     <img
//       src={Group}
//       alt="Team Meeting"
//       className="rounded-2xl w-full sm:w-[90%] h-[250px] sm:h-[280px] object-cover"
//     />

//     <div className="bg-[#dcebf6] rounded-2xl mt-4 flex flex-col justify-center items-center shadow relative sm:top-[-10px] h-[200px] sm:h-[260px] w-[90%] sm:w-[260px]">
//       <p className="text-4xl sm:text-6xl font-[800] font-Plus_Jakarta_Sans text-[#00669E]">
//         100%
//       </p>
//       <p className="text-black font-[400] mt-3 text-base sm:text-lg">
//         Client Satisfaction
//       </p>
//     </div>
//   </div>

//   {/* Right Column */}
//   <img
//     src={Labtest}
//     alt="Lab Team"
//     className="rounded-2xl w-full sm:w-[90%] h-[350px] sm:h-[590px] object-cover justify-self-center"
//   />
// </div>


        
//         <div className="lg:col-span-6 space-y-6 mb-8 ">
//         <button className="bg-[#00669E] text-white px-4 py-1.5 rounded-md text-sm font-[450] font-Manrope tracking-[0.02em] leading-7">
//   ABOUT OUR COMPANY
// </button>


//           <h1 className="text-4xl md:text-5xl font-Manrope font-semibold leading-tight text-black">
//           Smart Filtration, Proven Quality, & Reliable Service
//           </h1>

//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
//             <div className="flex items-start gap-3">
//               <FaFilter className="text-[#00669E] text-4xl mt-1" />
//               <p className="   font-[600] font-Manrope text-black leading-[30px]">
//                 NIRAN Sets Industry <br/> Standards in Filtration
//               </p>
//             </div>
//             <div className="flex items-start gap-3">
//               <FaBullseye className="text-[#00669E] text-4xl mt-1" />
//               <p className="text-black font-[600] font-Manrope leading-[30px]">
//                 Our Mission Is To Safeguard Your Progress
//               </p>
//             </div>
//           </div>

//           <p className="text-gray-700  t leading-[30px] font-['Plus Jakarta Sans'] mt-10">
//             Niran is a specialized brand offering advanced filtration solutions for the Food & Beverage and Pharmaceutical industries, designed to meet the highest standards of quality, safety, and performance.
//           </p>

//           <div className="flex flex-wrap items-center gap-6">
//             <button className="bg-[#00669E] text-white flex items-center gap-4 px-6 py-3  rounded-full font-medium font-Manrope transition Title case">
//               More About Us
//               <div className="w-[35px] h-[35px] flex items-center justify-center rounded-full bg-white">
//               <RiArrowRightUpFill  className=" text-black"/>
// </div>

//             </button>

//             <div className="flex items-center gap-3">
              


//             <div className="flex -space-x-2">
//   <Image
//     src={Person1}
//     alt="Client 1"
//     imageClassName="w-14 h-14 rounded-full border-2 border-white object-cover"
//   />
//   <img
//     src={Person2}
//     alt="Client 2"
//     className="w-14  h-14 rounded-full border-2 border-white object-cover"
//   />
//   <Image
//     src={Person3}
//     alt="Client 3"
//     imageClassName="w-14 h-14 rounded-full border-2 border-white object-cover"
//   />
// </div>

//               <p className="text-black text-md font-medium">
//                 Join Our 60000+ <br />
//                 Satisfied Worldwide Clients
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { FaBullseye, FaFilter } from "react-icons/fa";
import { RiArrowRightUpFill } from "react-icons/ri";
import { Image } from "primereact/image";

import Group from "../assets/Images/Group.jpg";
import Labtest from "../assets/Images/Labtest.jpg";
import Person1 from "../assets/Images/Person1.png";
import Person2 from "../assets/Images/person2.png";
import Person3 from "../assets/Images/Person3.png";

export default function AboutSection() {
  return (
    <section className="bg-[#F1F1F1] px-4 sm:px-8 md:px-12 lg:px-20 py-9 sm:py-10 lg:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-15 items-center">
        {/* LEFT IMAGE SECTION */}
    <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
  {/* Left Column */}
  <div className="grid grid-rows-2 gap-2 justify-items-center h-[500px]">
    {/* Top Image (50%) */}
    <div className="w-[100%] h-full">
      <img
        src={Group}
        alt="Team Meeting"
        className="rounded-2xl w-[100%] h-[95%] object-cover"
      />
    </div>

    {/* Bottom Box (50%) */}
    <div className="bg-[#dcebf6] rounded-2xl flex flex-col justify-center items-center shadow w-[100%] h-[95%] mx-auto">
      <p className="text-3xl sm:text-4xl md:text-5xl font-[800] font-Plus_Jakarta_Sans text-[#00669E]">
        100%
      </p>
      <p className="text-black font-[400] mt-2 sm:mt-3 text-sm sm:text-lg text-center">
        Client Satisfaction
      </p>
    </div>
  </div>

  {/* Right Column */}
  <div className="h-[490px]">
    <img
      src={Labtest}
      alt="Lab Team"
      className="rounded-2xl w-full h-full object-cover justify-self-center"
    />
  </div>
</div>

        {/* RIGHT TEXT SECTION */}
        <div className="lg:col-span-6 space-y-6 mb-10 text-center lg:text-left">
          {/* Tag */}
          <button className="bg-[#00669E] mt-8 text-white px-3 py-2 rounded-md text-xs font-medium font-Manrope tracking-[0.02em] uppercase">
            About Our Company
          </button>

          {/* Heading */}
          <h1 className="text-3xl sm:text-2xl md:text-4xl font-Manrope font-semibold leading-tight text-black">
            Smart Filtration, Proven<br/> Quality, & Reliable Service
          </h1>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-4">
            <div className="flex items-start gap-3 justify-center sm:justify-start">
              <FaFilter className="text-[#00669E] text-xl sm:text-2xl mt-1" />
              <p className="font-[570] font-Manrope text-black leading-[28px] sm:leading-[30px] text-base sm:text-sm">
                NIRAN Sets Industry <br className="hidden sm:block" /> Standards
                in Filtration
              </p>
            </div>

            <div className="flex items-start gap-3 justify-center sm:justify-start">
              <FaBullseye className="text-[#00669E] text-3xl sm:text-4xl mt-1" />
              <p className="text-black font-[570] font-Manrope leading-[28px] sm:leading-[30px] text-base sm:text-sm">
                Our Mission Is To Safeguard Your Progress
              </p>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 leading-[20px] sm:leading-[26px] font-['Plus Jakarta Sans'] mt-6 text-sm sm:xs">
            Niran is a specialized brand offering advanced filtration solutions
            for the Food & Beverage and Pharmaceutical industries, designed to
            meet the highest standards of quality, safety, and performance.
          </p>

          {/* CTA + Clients */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
           
            <button className="bg-[#00669E] text-white text-sm flex items-center gap-3 px-6 py-3 rounded-full font-medium font-Manrope hover:bg-[#00507c] transition-all duration-300">
  <span className="whitespace-nowrap">
    More About Us
  </span>
  <div className="w-[30px] h-[30px] flex items-center justify-center rounded-full bg-white">
    <RiArrowRightUpFill className="text-black text-lg" />
  </div>
</button>


            <div className="flex items-center gap-3">
              {/* Overlapping Images */}
              <div className="flex -space-x-2">
                <img
                  src={Person1}
                  alt="Client 1"
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-12 md:h-12 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={Person2}
                  alt="Client 2"
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-12 md:h-12 rounded-full border-2 border-white object-cover"
                />
                <img
                  src={Person3}
                  alt="Client 3"
                className="w-10 h-10 sm:w-10 sm:h-12 md:w-12 md:h-12 rounded-full border-2 border-white object-cover"
                />
              </div>

              <p className="text-black text-xs sm:text-xs font-medium text-center sm:text-left">
                Join Our 60,000+ <br /> Satisfied Worldwide Clients
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
