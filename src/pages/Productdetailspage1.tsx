import React from 'react'
import { RiHome2Line } from 'react-icons/ri'
import { Image } from 'primereact/image';
import { useParams } from "react-router-dom";
import Aboutimg from '../assets/Images/Aboutimg.jpg';

function Productdetailspage1() {

  const { slug } = useParams(); // 👈 get the clicked product slug

  return (
    <div>
      <section className="relative w-full h-[300px] md:h-[400px] overflow-hidden">

        <Image
          src={Aboutimg}
          alt="Product Header"
          className="absolute inset-0 w-full h-full background-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#003459]/90 via-[#003459]/60 to-transparent z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white top-10">
          
          {/* Convert slug from slug-format → normal text */}
          <h2 className="text-2xl md:text-3xl font-[600] mb-2">
            {slug.replace(/-/g, " ").toUpperCase()}
          </h2>

          <div className="flex items-center space-x-2 text-gray-300">
            <RiHome2Line className="text-[#74bbe4] w-5 h-5" />
            <p className="text-md md:text-base text-gray-300">/ Products / {slug.replace(/-/g, " ")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Productdetailspage1;
