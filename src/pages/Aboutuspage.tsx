import React, { useState } from 'react'
import { Image } from 'primereact/image';
import About from '../Components/About'

  import Aboutcard from '../Components/Aboutcard';
  import { FaTrophy, FaCogs, FaCheckCircle, FaFlask } from 'react-icons/fa';
  import { FaCheck } from "react-icons/fa6";

import Labtest from'../assets/Images/Labtest.jpg'
import missionImg from "../assets/Images/Mission.jpg";
import visionImg from "../assets/Images/Vision.jpg";
import valuesImg from "../assets/Images/Values.jpg";
import Mapimg from"../assets/Images/Mapimg.jpg";
import Aboutcarosal from '../Components/Aboutcarosal';
const Aboutuspage = () => {
 
    const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <About/>
    <Aboutcard/>

   
    <Aboutcarosal/>


    <section className="bg-[#F1F1F1] min-h-[620px] text-gray-800 px-6 py-10 md:px-16 lg:px-18 ">
    
      <div className="text-center mt-7 ">
        <span className="inline-block bg-[#00669E] text-white text-xs font-semibold px-3 py-2 font-Manrope rounded uppercase tracking-[2%]">
          What Sets Us Apart
        </span>
      </div>

      <div className="text-center mb-8"><h3 className="text-3xl md:text-4xl mt-8 font-Manrope font-[600] ">Discover the NIRAN Advantage</h3>

        <p className="mt-4 text-xl  md:text-base  font-Manrope leading-9 text-gray-600 ">
          Experience reliable filtration, personalized solutions, and expert support—trusted by<br/> industry leaders for quality, compliance, and long-term partnership.
        </p>
      </div>

    
  <div className="w-full mt-10 grid grid-cols-1 md:grid-cols-2 px-22 gap- gap-y-5 justify-items-center">

  {/* Card 1 */}
  <div className="flex items-center space-x-4 border border-gray-200 p-6 rounded-xl bg-white w-full  md:w-[96%]">
    <div className="bg-[#e7ebed] p-4 rounded-full flex items-center justify-center">
      <FaTrophy className="text-[#0680C9] text-2xl" />
    </div>
    <div>
      <h4 className="text-[15px] font-semibold">Proven Expertise</h4>
      <p className="text-[13px] text-[#697077] mt-1">
        State-of-the-art manufacturing ensures every instrument is a benchmark for accuracy.
      </p>
    </div>
  </div>

  {/* Card 2 */}
  <div className="flex items-center space-x-4 border border-gray-200 p-5 rounded-xl bg-white w-full md:w-[96%]">
    <div className="bg-[#e7ebed] p-4 rounded-full flex items-center justify-center">
      <FaCogs className="text-[#0680C9] text-2xl" />
    </div>
    <div>
      <h4 className="text-[15px] font-semibold">Custom-Made Solutions</h4>
      <p className="text-[13px] text-[#697077] mt-1">
        Tailored systems designed to meet your precise requirements.
      </p>
    </div>
  </div>

  {/* Card 3 */}
  <div className="flex items-center space-x-4 border border-gray-200 p-5 rounded-xl bg-white w-full md:w-[96%]">
    <div className="bg-[#e7ebed] p-4 rounded-full flex items-center justify-center">
      <FaCheckCircle className="text-[#0680C9] text-2xl" />
    </div>
    <div>
      <h4 className="text-[15px] font-semibold">Uncompromising Quality</h4>
      <p className="text-[13px] text-[#697077] mt-1">
        Rigorously tested for purity, performance, and regulatory standards.
      </p>
    </div>
  </div>

  {/* Card 4 */}
  <div className="flex items-center space-x-4 border border-gray-200 p-6 rounded-xl bg-white w-full  md:w-[96%]">
    <div className="bg-[#e7ebed] p-4 rounded-full flex items-center justify-center">
      <FaFlask className="text-[#0680C9] text-2xl" />
    </div>
    <div>
      <h4 className="text-[15px] font-semibold">Continuous Innovation</h4>
      <p className="text-[13px] text-[#697077] mt-1">
        We invest in R&D to deliver advanced filtration solutions.
      </p>
    </div>
  </div>

</div>



    </section>







<div className="relative  w-full h-[670px]">
      {/* Background Image with gradient */}
      <Image
        src={Mapimg}
        alt="Team Meeting"
        className="rounded-2xl w-full h-[500px] object-cover opacity-75"
      />
      <div
        className="absolute inset-0 rounded-2xl"
        style={{
          background:
            "linear-gradient(to right, rgba(0,102,158,0.5), rgba(0,0,0,0.6))",
        }}
      ></div>

      {/* Text + Button Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white">
        <h4 className="font-Manrope text-2xl mb-4">
          See Our Solutions In Action
        </h4>
        <h3 className="text-6xl font-[600] mb-4 font-Manrope">
          Watch Our Filtration Expertise
        </h3>
        <h4 className="font-Manrope text-xl mt-1">
          Discover how NIRAN products elevate quality, safety, and efficiency in
          real-world <br /> applications.
        </h4>

        {/* Play Button */}
        <button
          className="w-20 h-20 mt-6 bg-white/80 text-black rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          onClick={() => setIsOpen(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            className="w-10 h-10"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      {/* Video Popup Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="relative bg-black rounded-2xl overflow-hidden w-[90%] md:w-[60%] h-[300px] md:h-[400px]">
            {/* 🎥 Replace the YouTube link below with your own video link if needed */}
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/Tu0J8KqMHeE?autoplay=1"
              title="NIRAN Filtration Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>

            {/* Close Button */}
            <button
              className="absolute top-2 right-3 text-white text-2xl font-bold hover:text-gray-300"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>


    </div>
  )
}

export default Aboutuspage;
