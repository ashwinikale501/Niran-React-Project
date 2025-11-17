import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaBullseye, FaFilter } from "react-icons/fa";
import Group from'../assets/Images/Group.jpg'
import Labtest from'../assets/Images/Labtest.jpg'
import { Image } from 'primereact/image';
import Person1 from '../assets/Images/Person1.png'
import Person2 from '../assets/Images/person2.png'
import Person3 from '../assets/Images/Person3.png'


export default function AboutSection() {
  return (
    
    <section className="bg-[#F1F1F1] px-6 py-16 md:px-12 lg:px-20 ">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
        
       
        <div className="lg:col-span-6 grid grid-cols-2 gap-6 ">
 
  <div className="flex flex-col gap-6">
    <div className="relative">
      <img
        src={Group}
        alt="Team Meeting"
        className="rounded-2xl w-full h-[315px] object-cover" 
      />
    </div>

    <div className="bg-[#d8ebf8] rounded-2xl flex flex-col justify-center items-center shadow w-full h-[315px]">
      <h2 className="text-6xl sm:text-7xl font-[800]  font-Plus Jakarta Sans text-[#00669E]">
        100%
      </h2>
      <p className="text-gray-600 text-sm mt-2">Client Satisfaction</p>
    </div>
  </div>


  <div>
    <img
      src={Labtest}
      alt="Lab Team"
      className="rounded-2xl w-full h-[655px] object-cover"
    />
  </div>
</div>

       
        <div className="lg:col-span-6 space-y-5  ">
        <button className="bg-[#00669E] text-white px-4 py-1 rounded-md text-xs  font-Manrope tracking-[0.02em] leading-7">
  ABOUT OUR COMPANY
</button>


          <h1 className="text-2xl md:text-4xl font-Manrope font-[600] leading-tight text-black">
          Smart Filtration, Proven Quality, & Reliable Service
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <FaFilter className="text-[#00669E] text-2xl mt-2" />
              <p className=" font-medium text-sm font-Manrope text-black leading-[25px]">
                NIRAN Sets Industry <br/> Standards in Filtration
              </p>
            </div>
            <div className="flex items-start gap-3">
              <FaBullseye className="text-[#00669E] text-2xl mt-1" />
              <p className="text-black text-sm font-medium font-Manrope leading-[25px]">
                Our Mission Is To Safeguard Your Progress
              </p>
            </div>
          </div>

          <p className="text-gray-600 text-[14px] leading-[22px] font-['Plus Jakarta Sans']">
            Niran is a specialized brand offering advanced filtration solutions for the Food  & Beverage and Pharmaceutical industries, designed to meet the highest standards of quality, safety, and performance.
          </p>
          <p  className="text-gray-600 text-[14px] leading-[22px] mb- font-['Plus Jakarta Sans']"> Niran is a specialized brand offering advanced filtration solutions for the Food & Beverage and Pharmaceutical industries, designed to meet the highest standards of quality, safety, and performance.</p>
          <p className="text-gray-600 text-[14px] leading-[22px] font-['Plus Jakarta Sans']">Backed by the strong legacy of Fleetguard Filters Private Limited (FFPL) a leader in filtration since 1987, NIRAN draws upon over three decades of expertise in developing cutting-edge filtration technologies. Headquartered in Pune, Maharashtra, FFPL has partnered with Atmus Filtration Technologies (formerly Cummins Filtration U.S.A) to deliver world-class solutions that have consistently served the diverse needs of OEMs and end-users in both on-highway and off-highway applications.
          </p>
          <p className="text-gray-600 text-[14px] leading-[22px]   font-['Plus Jakarta Sans']">Now, with NIRAN, this proven experience and commitment to excellence are being extended to new industries, ensuring trusted filtration solutions across critical applications.</p>
        </div>
      </div>
    </section>





  );
}
