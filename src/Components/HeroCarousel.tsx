// import React, { useState, useEffect } from "react";
// import { Carousel } from "primereact/carousel";
// import { GoTriangleLeft, GoTriangleRight } from "react-icons/go";
// import Herosection from '../assets/Images/Herosection.jpg'
// const HeroCarousel = () => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   const slides = [
//     {
//       image: Herosection,
//       subtitle: "from pharma to food —",
//       title: "filtration that powers progress.",
//       text: "Our filtration solutions are engineered for efficiency, purity, and reliability across Food & Beverages, Pharmaceuticals, and Water industries.",
//     },
//     {
//       image: Herosection,
//       subtitle: "innovating every drop —",
//       title: "advanced water purification systems.",
//       text: "Delivering precision and performance to ensure sustainability and purity at every stage of filtration.",
//     },
//     {
//       image: Herosection,
//       subtitle: "pure performance —",
//       title: "solutions built for industries that care.",
//       text: "From design to delivery, our systems support the highest quality standards for your processes.",
//     },
//   ];

//   // Auto-slide every 4 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveIndex((prev) => (prev + 1) % slides.length);
//     }, 4000);
//     return () => clearInterval(interval);
//   }, [slides.length]);

//   const slideTemplate = (slide) => {
//     return (
//       <section className="relative w-full h-screen overflow-hidden">
//         <img
//           src={slide.image}
//           alt="Hero background"
//           className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-[4000ms] ease-in-out scale-110 hover:scale-100"
//         />

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black/40 z-10" />

//         {/* Text Content */}
//         <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-16 text-left max-w-4xl">
//           <h2 className="text-gray-300 text-lg md:text-xl mb-2 font-Manrope">
//             {slide.subtitle}
//           </h2>
//           <h1 className="text-white text-3xl md:text-5xl font-Manrope mb-4 leading-tight capitalize">
//             {slide.title}
//           </h1>
//           <p className="text-gray-300 text-base md:text-lg font-Manrope mb-8 max-w-2xl">
//             {slide.text}
//           </p>

//           <div className="flex gap-4">
//             <button className="bg-[#00669E] text-white font-semibold px-6 py-4 rounded hover:bg-blue-800 transition">
//               KNOW MORE ↗
//             </button>
//             <button className="bg-white flex items-center justify-center gap-2 text-black font-semibold px-6 py-4 rounded hover:bg-gray-100 transition">
//               VIRTUAL TOUR
//               <GoTriangleRight className="w-[24px] h-[24px] text-[#00669E]" />
//             </button>
//           </div>
//         </div>


//         <div className="absolute bottom-6 right-10 flex gap-4 z-20">
//           <button className="w-8 h-8 bg-white text-blue-900 rounded-full flex items-center justify-center hover:bg-gray-200">
//             <GoTriangleLeft className='w-[24px] h-[24px]' />
//           </button>
//           <button className="w-8 h-8 bg-white text-blue-900 rounded-full flex items-center justify-center hover:bg-gray-200">
//             <GoTriangleRight className='w-[24px] h-[24px]' />
//           </button>
//         </div>
//       </section>
//     );
//   };

//   return (
//     <Carousel
//       value={slides}
//       itemTemplate={slideTemplate}
//       numVisible={1}
//       numScroll={1}
//       circular
//       autoplayInterval={4000}
//       showNavigators={false}
//       showIndicators={false}
//       onPageChange={(e) => setActiveIndex(e.page)}
//     />
//   );
// };

// export default HeroCarousel;



import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "From innovation to assurance-",
    subtitle: "filtration that powers progress.",
    desc: "Our filtration solutions are engineered for efficiency, purity, and reliability across Food & Beverages, Pharmaceuticals, and Water industries.",
    img: "https://images.pexels.com/photos/5735317/pexels-photo-5735317.jpeg",
  },
  {
    id: 2,
    title: "innovation meets purity —",
    subtitle: "sustainability through filtration.",
    desc: "Delivering clean solutions that protect the environment and advance industries worldwide.",
    img: "https://images.pexels.com/photos/16840793/pexels-photo-16840793.jpeg",
  },
  {
    id: 3,
    title: "technology that inspires —",
    subtitle: "engineering the future of clean.",
    desc: "With advanced filtration technology, we ensure reliability and performance in every application.",
    img: "https://images.pexels.com/photos/6627865/pexels-photo-6627865.jpeg",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  // Auto scroll every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [current]);

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[115vh] overflow-hidden text-white">
      {/* Background Image with zoom effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[current].id}
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          exit={{ scale: 1.1, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${slides[current].img})`,
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      {/* Text Content */}
      <div className="relative z-10 h-full flex  flex-col justify-center px-10 md:px-24 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[current].id + "-text"}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <p className="text-md md:text-3xl text-blue-100 font-light  tracking-wide">
              {slides[current].title}
            </p>
            <h1 className="text-2xl md:text-5xl font-[500] mt-4 leading-tight">
              {slides[current].subtitle}
            </h1>
            <p className="text-lg text-gray-200 mt-5">{slides[current].desc}</p>

            <div className="flex gap-4 mt-10">
              <button className="bg-blue-800 hover:bg-blue-900 px-5 py-4 rounded-md  text-xs font-[500] transition-all duration-300">
                KNOW MORE →
              </button>
              <button className="bg-white text-black hover:bg-gray-100 px-5 py-4  text-xs font-[500]  rounded-md transition-all duration-300">
                BRAND TOUR ▶
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-10 right-10 flex gap-3">
        <button
          onClick={handlePrev}
          className="w-10 h-10 flex justify-center items-center rounded-full bg-white text-blue-800 hover:bg-blue-100 transition"
        >
          ‹
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 flex justify-center items-center rounded-full bg-white text-blue-800 hover:bg-blue-100 transition"
        >
          ›
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="absolute bottom-10 left-25 flex gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-[3px] w-4 rounded-full transition-all duration-300 ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
