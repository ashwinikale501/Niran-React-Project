// // import { useEffect, useRef } from "react";

// // const IndustriesCarousel = ({ industries }) => {
// //   const scrollRef = useRef(null);

// //   // Auto-scroll effect
// //   useEffect(() => {
// //     const scrollContainer = scrollRef.current;
// //     let scrollDirection = 1;

// //     const scroll = () => {
// //       if (!scrollContainer) return;
// //       scrollContainer.scrollLeft += scrollDirection * 1.5; // scroll speed

// //       if (
// //         scrollContainer.scrollLeft + scrollContainer.clientWidth >=
// //         scrollContainer.scrollWidth
// //       ) {
// //         scrollDirection = -1; // reverse direction
// //       } else if (scrollContainer.scrollLeft <= 0) {
// //         scrollDirection = 1; // reverse direction
// //       }
// //     };

// //     const interval = setInterval(scroll, 20);
// //     return () => clearInterval(interval);
// //   }, []);

// //   return (
// //     <section className="bg-white px-4 py-8 md:px-12">
// //       <div
// //         ref={scrollRef}
// //         className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide"
// //       >
// //         {industries.map(({ image }, index) => (
// //           <div
// //             key={index}
// //             className="relative min-w-[300px] sm:min-w-[400px] md:min-w-[450px] rounded-lg overflow-hidden shadow-md group"
// //           >
// //             <img
// //               src={image}
// //               alt={`industry-${index}`}
// //               className="w-full h-[500px] object-cover transition-transform duration-300 group-hover:scale-105"
// //             />
// //             {/* Dash */}
// //             <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 w-12 h-[3px] bg-white rounded-full"></div>
// //           </div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default IndustriesCarousel;
// // ✅ Imports
// import React, { useRef, useEffect, useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { Image } from 'primereact/image';
// import Beer from '../assets/Images/Beer.png'

// // ✅ Example data
// const industriesData = [
//   {
//     label: "Food & Beverages",
//     image: Beer,
//   },
//   {
//     label: "Pharmaceuticals",
//     image: Beer,
//   },
//   {
//     label: "Automotive",
//     image: Beer,
//   },
//   {
//     label: "Construction",
//     image: Beer,
//   },
//   {
//     label: "Healthcare",
//     image: Beer,
//   },
// ];

// const IndustriesSection = ({ industries = industriesData }) => {
//   const sliderRef = useRef(null);
//   const [direction, setDirection] = useState("right");

//   const settings = {
   
//     infinite: true,
//     speed: 2000,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: false, // handled manually
//     cssEase: "linear",
//     arrows: false,
//     pauseOnHover: false,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 480, settings: { slidesToShow: 1 } },
//     ],
//   };

//   // 🧠 Ping-pong effect
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!sliderRef.current) return;
//       direction === "right"
//         ? sliderRef.current.slickNext()
//         : sliderRef.current.slickPrev();
//     }, 2500);

//     const reverseTimer = setInterval(() => {
//       setDirection((prev) => (prev === "right" ? "left" : "right"));
//     }, 10000);

//     return () => {
//       clearInterval(interval);
//       clearInterval(reverseTimer);
//     };
//   }, [direction]);

//   return (
//     <section className="bg-white py-8">
//       {/* Title */}
//       <h1 className="text-4xl md:text-5xl font-Manrope font-medium text-center leading-tight mb-9 text-black">
//         Industries
//       </h1>

//       {/* Tabs */}
//       <div className="flex justify-center gap-2 mb-8 flex-wrap">
//         <button className="bg-[#00669E] text-white px-4 py-2 font-Manrope font-semibold tracking-[2%] uppercase">
//           FOOD & BEVERAGES
//         </button>
//         <button className="bg-white text-black border border-gray-300 px-4 py-2 font-semibold font-Manrope uppercase tracking-[2%]">
//           PHARMACEUTICALS
//         </button>
//       </div>

//       {/* Carousel */}
//       <Slider ref={sliderRef} {...settings}>
//         {industries.map((item, index) => (
//           <div key={index} className="px-2">
//             <div className="relative group overflow-hidden rounded-lg shadow-md">
//               <img
//                 src={item.image}
//                 alt={item.label}
//                 className="w-full h-[500px] object-cover transition-transform duration-300 group-hover:scale-105 "
//               />
//             <div className="absolute bottom-0 left-0 right-0 bg-opacity-50 text-white py-4 text-md font-medium ml-[20px]">
//   {item.label}
// </div>



//             </div>
//           </div> 
//         ))}
//       </Slider>

//       {/* ✅ Two Dashes Below the Carousel */}
//       <div className="flex justify-center gap-2 mt-6">
//         <div className="w-8 h-[3px] bg-[#00669E] rounded-full"></div>
//         <div className="w-8 h-[3px] bg-[#00669E] rounded-full"></div>
//       </div>

//       {/* View All Button */}
//       <div className="flex justify-center mt-8">
//         <button className="bg-[#00669E] text-white px-6 py-2 font-semibold capitalize font-Manrope tracking-[2%] flex items-center gap-2">
//           View All <span>➔</span>
//         </button>
//       </div>
//     </section>
//   );
// };

// export default IndustriesSection;
// import React, { useRef, useEffect, useState } from "react";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Beer from "../assets/Images/Beer.png"; 
// import Microbery from"../assets/Images/Microbery.jpg"
// import Wine from"../assets/Images/Wine.jpg"
// import Sprite from"../assets/Images/Sprite.jpg"
// import Softdrink from"../assets/Images/Softdrink.jpg"
// import Water from"../assets/Images/Water.jpg"


// const industriesData = [
//   { label: "Microbery", image: Microbery },
//   { label: " Wine", image: Wine },
//   { label: "Sprite", image:Sprite  },
//   { label: "Beer", image: Beer },
//   { label: "Softdrink", image: Softdrink },
//   { label: "Water", image: Water },
// ];

// const IndustriesSection = ({ industries = industriesData }) => {
//   const sliderRef = useRef(null);
//   const [direction, setDirection] = useState("right");

//   const settings = {
//     infinite: true,
//     speed: 2000,
//     slidesToShow: 4,
//     slidesToScroll: 1,
//     autoplay: false, 
//     cssEase: "linear",
//     arrows: false,
//     pauseOnHover: false,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 3 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 480, settings: { slidesToShow: 1 } },
//     ],
//   };

 
//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (!sliderRef.current) return;
//       direction === "right"
//         ? sliderRef.current.slickNext()
//         : sliderRef.current.slickPrev();
//     }, 2500);

//     const reverseTimer = setInterval(() => {
//       setDirection((prev) => (prev === "right" ? "left" : "right"));
//     }, 10000);

//     return () => {
//       clearInterval(interval);
//       clearInterval(reverseTimer);
//     };
//   }, [direction]);

//   return (
//     <section className="bg-white py-8">
      
//       <h1 className="text-5xl md:text-5xl font-Manrope font-semibold text-center leading-tight mb-9 text-black">
//         Industries
//       </h1>

    
//       <div className="flex justify-center gap-2 mb-8 flex-wrap">
//       <button className="bg-[#00669E] text-white px-6 py-3 font-Manrope rounded-md font-medium tracking-[2%] uppercase">
//   FOOD & BEVERAGES
// </button>

//         <button className=" text-black bg-[#F1F1F1] border border-gray-200   rounded-md px-6 py-3 font-semibold font-Manrope uppercase tracking-[2%]">
//           PHARMACEUTICALS
//         </button>
//       </div>

      
//       <Slider ref={sliderRef} {...settings}>
//         {industriesData.map((item, index) => (
//           <div key={index} className="px-2">
//             <div className="relative group overflow-hidden rounded-xl shadow-md">
              
//               <img
//                 src={item.image}
//                 alt={item.label}
//                 className="w-full h-[500px] object-cover transition-transform duration-300 group-hover:scale-105 text-5xl"
//               />

   
//               <div className="absolute inset-0 bg-gradient-to-t from-[#001F2E]/90 via-[#001F2E]/60 to-transparent"></div>

            
//               <div className="absolute bottom-5 left-5 text-white text-lg font-Manrope font-medium z-10">
//                 {item. label}
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>

   
//       <div className="flex justify-center gap-2 mt-6">
//         <div className="w-5 h-[3px] bg-[#00669E] rounded-full"></div>
//         <div className="w-5 h-[3px] bg-[#00669E] rounded-full"></div>
//       </div>

    
//       <div className="flex justify-center mt-8">
//         <button className="bg-[#00669E] text-white px-6 py-2 font-semibold capitalize font-Manrope tracking-[2%] flex items-center gap-2 rounded-lg">
//           View All <span>➔</span>
//         </button>
//       </div>
//     </section>
//   );
// };

// export default IndustriesSection;



import React, { useRef, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Beer from "../assets/Images/Beer.jpg"
import Microbery from "../assets/Images/Microbery.jpg";
import Wine from "../assets/Images/Wine.jpg";
import Sprite from "../assets/Images/Sprite.jpg";
import Softdrink from "../assets/Images/Softdrink.jpg";
import Water from "../assets/Images/Water.jpg";
import { RiArrowRightUpFill } from "react-icons/ri";

const industriesData = [
  { label: "Microbery", image: Microbery },
  { label: "Wine", image: Wine },
  { label: "Sprite", image: Sprite },
  { label: "Beer", image: Beer },
  { label: "Softdrink", image: Softdrink },
  { label: "Water", image: Water },
];

const IndustriesSection = ({ industries = industriesData }) => {
  const sliderRef = useRef(null);
  const [direction, setDirection] = useState("right"); 

  const settings = {
    infinite: true,
    speed: 2000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
    beforeChange: (current, next) => {
      // Detect scroll direction
      if (next > current) {
        setDirection("right");
      } else {
        setDirection("left");
      }
    },
  };


  useEffect(() => {
    const interval = setInterval(() => {
      if (!sliderRef.current) return;
      direction === "right"
        ? sliderRef.current.slickNext()
        : sliderRef.current.slickPrev();
    }, 2500);

    const reverseTimer = setInterval(() => {
      setDirection((prev) => (prev === "right" ? "left" : "right"));
    }, 10000);

    return () => {
      clearInterval(interval);
      clearInterval(reverseTimer);
    };
  }, [direction]);

  return (
    <section className="bg-[#FFFFFF] py-8 mt-8">

      <h1 className="text-4xl md:text-4xl font-Manrope font-[550] text-center tracking-wide  leading-tight mb-9 text-black">
        Industries
      </h1>

      <div className="flex justify-center gap-2  flex-wrap">
        <button className="bg-[#00669E] text-white px-5 py-3 font-Manrope rounded-md font-[450] tracking-[2%] text-sm  uppercase">
          FOOD & BEVERAGES
        </button>
        <button className="text-black bg-[#F1F1F1] border border-gray-200 rounded-md text-sm px-5 py-2 font-[450] font-Manrope uppercase tracking-[2%]">
          PHARMACEUTICALS
        </button>
      </div>

      <Slider ref={sliderRef} {...settings}>
        {industriesData.map((item, index) => (
          <div key={index} className="px-2 mt-12">
            <div className="relative group overflow-hidden rounded-xl shadow-md">
              <img
                src={item.image}
                alt={item.label}
                className="w-full h-[450px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#001F2E]/90 via-[#001F2E]/0 to-transparent group-hover:from-[#001F2E]/100"></div>
              <div className="absolute bottom-5 left-5 text-white text-lg font-Manrope font-medium z-10">
                {item.label}
              </div>
            </div>
          </div>
        ))}
      </Slider>

     
      <div className="flex justify-center gap-2 mt-6 transition-all duration-300">
        <div
          className={`w-4 h-[3px]  transition-all duration-300 ${
            direction === "left" ? "bg-[#00669E]" : "bg-gray-300"
          }`}
        ></div>
        <div
          className={`w-4 h-[3px] rounded-full transition-all duration-300 ${
            direction === "right" ? "bg-[#00669E]" : "bg-gray-300"
          }`}
        ></div>
      </div>

   
      <div className="flex justify-center mt-10">
        <button className="bg-[#00669E] text-white  text-md  px-7 py-2 font-[430] capitalize font-Manrope tracking-[2%] flex items-center gap-2 rounded-lg">
          View All  <RiArrowRightUpFill />
        </button>
      </div>
    </section>
  );
};

export default IndustriesSection;
