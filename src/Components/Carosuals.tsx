import React, { useEffect, useRef, useState } from "react";
import { RiArrowRightUpFill, RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import { ArrowUpRight } from "lucide-react";

import FoodFiltresation from "../assets/Images/FoodFiltresation.jpg";
import PharmaFlitrasation from "../assets/Images/PharmaFlitrasation.jpg";
import WaterSolution from "../assets/Images/WaterSolution.jpg";

export default function BlogsSection() {
  const blogs = [
    {
      image: FoodFiltresation,
      tags: ["Food Filtration", "Food Safety"],
      title: "Unlocking Purity In Food Filtration",
      description:
        "How precision filters help safeguard taste and safety in food production.",
      slug: "unlocking-purity-in-food-filtration",
    },
    {
      image: PharmaFlitrasation,
      tags: ["Pharma Filtration", "Pharma Safety"],
      title: "Pharma Filtration: Meeting Compliance",
      description:
        "Technologies that drive regulatory compliance and quality in pharmaceuticals.",
      slug: "pharma-filtration-meeting-compliance",
    },
    {
      image: WaterSolution,
      tags: ["Water Filtration", "Water Safety"],
      title: "Water Solutions For A Sustainable Future",
      description:
        "Innovative filtration helping industries achieve cleaner, safer water.",
      slug: "water-solutions-for-a-sustainable-future",
    },
    {
      image: FoodFiltresation,
      tags: ["Food Filtration", "Food Safety"],
      title: "Unlocking Purity In Food Filtration",
      description:
        "How precision filters help safeguard taste and safety in food production.",
      slug: "unlocking-purity-in-food-filtration",
    },
    {
      image: PharmaFlitrasation,
      tags: ["Pharma Filtration", "Pharma Safety"],
      title: "Pharma Filtration: Meeting Compliance",
      description:
        "Technologies that drive regulatory compliance and quality in pharmaceuticals.",
      slug: "pharma-filtration-meeting-compliance",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  // const totalSlides = blogs.length;
  const totalSlides = Math.ceil(blogs.length / 4); // 4 slides visible at a time
  const autoPlayRef = useRef<() => void>(() => {});

  const scrollPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const scrollNext = () => {
    setCurrentIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    autoPlayRef.current = scrollNext;
  });
  useEffect(() => {
    const play = () => autoPlayRef.current();
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-[#F2F2F2] text-black relative overflow-hidden">
      <div className="mx-auto text-center">
        {/* Header */}
        <div className="mb-4">
          <span className="px-4 py-2 font-manrope text-xs font-[400] bg-[#00669E] text-white rounded-md uppercase ">
            Insights & Innovations
          </span>
        </div>
        <p className="text-2xl lg:text-4xl font-[600] font-manrope my-3">
  Latest From Our Blog
</p>

        <p className="text-gray-500 mb-10 font-manrope">
          Explore trends, tips, and expert views on filtration for every industry.
        </p>

        {/* Carousel */}
        <div className="relative flex items-center justify-center w-full">
          
          {/* Carousel Track */}
          <div className="overflow-hidden w-[95%]">
            <div
              className="flex transition-transform duration-700 ease-in-out gap-6"
              style={{
                transform: `translateX(-${currentIndex * 25}%)`, // 3 visible + 4th partial
              }}
            >
              {blogs.map((blog, i) => (
                <div
                  key={i}
                  className="min-w-[32%] bg-white border border-gray-200 shadow-sm rounded-2xl overflow-hidden group cursor-pointer"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-95 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Hover Icon */}
                    <div className="absolute mb-10 inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <a
                        href={`/blogs/view/${blog.slug}`}
                        className="bg-white text-[#00669E] p-3 rounded-full shadow-lg"
                      >
                        <ArrowUpRight className="w-5 h-5" />
                      </a>
                    </div>

                    {/* Text Area */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 mx-4 rounded-t-2xl shadow-md bg-white h-[160px] flex flex-col justify-between">
                      <div className="overflow-hidden">
                        <div className="flex flex-wrap gap-2 mb-3">
                          {blog.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="bg-[#E9F2FB] text-[#00669E] text-xs px-2 py-1 rounded-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2 text-left">
                          {blog.title}
                        </h3>
                        <p className="text-gray-500 text-sm leading-relaxed text-left line-clamp-2">
                          {blog.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

         
        </div>

        {/* Indicators */}
        <div className="flex justify-center items-center gap-3 mt-6">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1 w-5 rounded-full transition-all ${
                i === currentIndex ? "bg-[#005b83]" : "bg-gray-300"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-8">
          <a
            href="/blogs"
            className="flex gap-2 bg-[#00669E] text-[15px] text-white cursor-pointer py-3 px-7 rounded-lg"
          >
            View All
            <RiArrowRightUpFill size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}
