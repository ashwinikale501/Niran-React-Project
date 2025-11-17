

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import missionImg from "../assets/Images/Mission.jpg";
import visionImg from "../assets/Images/Vision.jpg";
import valuesImg from "../assets/Images/Values.jpg";
import { AiTwotoneCheckCircle } from "react-icons/ai";

const MissionVisionValues = () => {
  const [active, setActive] = useState("mission");


  const data = [
  {
    id: "mission",
    title: "Our Mission",
    image: missionImg,
    points: [
      "Prioritize work of the employees to get the best results.",
      "Ensure that we have the best in class productivity.",
      "Make our products available in all the markets at all times.",
      "To have products / technology ahead of demand and fit for market.",
      "Use TOC principles as the only way of managing the organization."
    ],
  },
  {
    id: "vision",
    title: "Our Vision",
    image: visionImg,
    points: [
      "To be the most trusted name in filtration worldwide.",
      "Lead with innovation and sustainable practices.",
      "Create long-term value for customers and stakeholders."
    ],
  },
  {
    id: "values",
    title: "Our Values",
 image: valuesImg,
    points: [
      "Integrity and transparency.",
      "Teamwork and mutual respect.",
      "Commitment to quality and excellence."
    ],
  },
];

 

  return (
    <section className="bg-[#00669E] text-white py-16 px-10 font-Manrope">
      <div className="text-center mb-14">
        <button className="bg-black text-white text-xs font-[500]font-Manrope p-2 px-3 uppercase tracking-wider rounded-md mb-3">
          Our Guiding Principles
        </button>
        <p className="text-3xl md:text-4xl font-[500]">
          Mission Vision & Values
        </p>
        <p className="mt-4 text-base md:text-md text-gray-200 max-w-2xl mx-auto leading-relaxed">
          Guided by purpose and principles, we create filtration solutions that
          elevate quality, inspire trust, and advance a safer, sustainable world.
        </p>
      </div>

      

{/* Cards */}
      <div className="flex justify-center items-stretch gap-4 max-w-5xl mx-auto px-7">
        {data.map((item) => {
          const isActive = active === item.id;
          return (
            <motion.div
              key={item.id}
              layout
              transition={{ layout: { duration: 0.1, ease: "easeInOut" } }}
              onClick={() => setActive(item.id)}
              className={`relative rounded-3xl overflow-hidden cursor-pointer ${
                isActive ? "flex-[3]" : "flex-[1]"
              }`}
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "420px",
              }}
            >
              {/* Overlay */}
              <motion.div
                className="absolute inset-0 bg-black"
                animate={{ opacity: isActive ? 0.55 : 0.65 }}
                transition={{ duration: 0.1 }}
              />

              {/* Expanded Card Content */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 30 }}
                    transition={{ duration: 0.1 }}
                    className="relative z-10 p-8 mt-20 flex flex-col justify-center h-full"
                  >
                    <motion.h3
                      layout
                      className="text-2xl font-semibold mb-4"
                      transition={{ duration: 0.1 }}
                    >
                      {item.title}
                    </motion.h3>
                    <ul className="space-y-2 text-sm text-gray-100">
                      {item.points.map((point, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span><AiTwotoneCheckCircle /></span> {point}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Collapsed Card Label */}
              {!isActive && (
                <motion.div
                  key="label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="absolute inset-0 flex justify-center items-center"
                >
                  <motion.h3
                    animate={{ rotate: 90 }}
                    transition={{ duration: 0.1, ease: "easeInOut" }}
                    className="text-2xl mt-60 font-semibold whitespace-nowrap"
                  >
                    {item.title}
                  </motion.h3>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
   
    </section>
  );
};

export default MissionVisionValues;
