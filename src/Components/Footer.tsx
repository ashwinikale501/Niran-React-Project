import React from 'react';
import { Image } from 'primereact/image';
import Footerimg from '../assets/Images/Footerimg.jpg';
import Logoimg from '../assets/Images/Niranlogo.png';
import { FaLocationDot } from 'react-icons/fa6';
import { FaEnvelope, FaPhoneAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="relative bg-gray-900 text-white pt-16 pb-[100px] md:px-20 overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={Footerimg}
          alt="Industrial background"
          className="w-full h-full object-cover opacity-9"
        />
      </div>

      {/* MAIN GRID */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-60">

        {/* LEFT SIDE — Logo + Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          {/* Logo */}
          <div className="w-[180px] h-[75px] bg-white flex items-center justify-center p-4 rounded-[8px] mt-17">
            <Image src={Logoimg} className="w-[100px] h-[20px]" />
          </div>

          {/* Contact Section */}
          <div className="">
            <h3 className="text-md font-medium mb-4 capitalize">Contact Us</h3>

            <div className="flex items-start gap-1 text-gray-300">
              <FaLocationDot className="text-xs mt-1" />
              <h3 className="text-md font-medium mb-2 capitalize">Address</h3>
            </div>

            <p className="ml-[13px] text-xs">
              2972 Westheimer Rd. Santa Ana, Illinois 85486
            </p>

            <div className="flex items-center gap-1 mt-4 text-gray-300">
              <FaPhoneAlt className="text-xs mb-2" />
              <h3 className="text-md font-medium mb-2 capitalize">Phone</h3>
            
            </div>  
            <p  className="text-xs   ml-[13px]" >(207) 555-0113</p>

            <div className="flex items-center gap-1 mt-4 text-gray-300">
              <FaEnvelope className="text-xs mb-3" />
              <h3 className="text-md font-medium  mb-2 capitalize">Email</h3>
            </div>
            <p  className="text-xs   ml-[13px]" >(207) 555-0113</p>



          </div>

        </div>

        {/* RIGHT SIDE — Useful Links + Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-">

          {/* Useful Links */}
          <div>
            <h3 className="text-md font-medium mb-4">Useful Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">Overview</a></li>
              <li><a href="#" className="hover:underline">Pricing</a></li>
              <li><a href="#" className="hover:underline">Customer Stories</a></li>
              <li><a href="#" className="hover:underline">Blogs</a></li>
              <li><a href="#" className="hover:underline">Guides & Tutorials</a></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-md font-medium mb-4">Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Media Kit</a></li>
              <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
            </ul>
          </div>

        </div>

      </div>

      {/* COPYRIGHT BAR */}
      <div className="absolute bottom-0 left-0 w-screen z-10 text-center text-sm text-gray-400">
        <div className="w-full h-[40px] bg-black flex items-center justify-center">
          © 2023 Niran Ltd. All Rights Reserved.
        </div>
      </div>

    </footer>
  );
};

export default Footer;
