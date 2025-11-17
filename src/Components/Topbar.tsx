import React from "react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaEnvelope, FaPhoneAlt, FaClock } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const TopBar = () => {
  return (
    <div className=" sticky top-0 z-50   bg-[#00669E]   text-white text-sm font-Manrope py-2 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
      
      {/* Left Section — Social Icons */}
      <div className="flex items-center gap-3 mb-2 md:mb-0">
        <a href="#" className="p-2 rounded-md border border-white/40 hover:bg-white/20 transition">
          <FaLinkedinIn className="w-3 h-3" />
        </a>
        <a href="#" className="p-2 rounded-md border border-white/40 hover:bg-white/20 transition">
          <FaFacebookF className="w-3 h-3" />
        </a>
        <a href="#" className="p-2 rounded-md border border-white/40 hover:bg-white/20 transition">
          <FaInstagram className="w-3 h-3" />
        </a>
        <a href="#" className="p-2 rounded-md border border-white/40 hover:bg-white/20 transition">
          <FaXTwitter className="w-3 h-3" />
        </a>
        <a href="#" className="p-2 rounded-md border border-white/40 hover:bg-white/20 transition">
          <FaYoutube className="w-3 h-3" />
        </a>
      </div>


      <div className="flex items-center gap-5 text-white/90 text-[12px]">
        <div className="flex items-center    gap-2">
          <FaEnvelope className="text-[#ADCEE0]" />
          <span className="text-[#ADCEE0]"   >niranenterprises@gmail.com</span>
        </div>
        <span className="text-[#ADCEE0]">|</span>

        <div className="flex items-center gap-2">
          <FaPhoneAlt className="text-[#ADCEE0]" />
          <span  className="text-[#ADCEE0]" >+91 25555 65555</span>
        </div>
        <span className="text-[#ADCEE0]">|</span>

        <div className="flex items-center gap-2">
          <FaClock className="text-[#ADCEE0]" />
          <span className="text-[#ADCEE0]" >Mon – Sat 10:00AM – 04:00PM</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
