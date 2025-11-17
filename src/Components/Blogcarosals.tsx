import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Pagination } from "swiper/modules";

import PharmaFlitrasation from"../assets/Images/PharmaFlitrasation.jpg"
import FoodFiltresation from"../assets/Images/FoodFiltresation.jpg"
import  WaterSolution from"../assets/Images/WaterSolution.jpg"
const blogs = [
  {
    id: 1,
    image: FoodFiltresation,
    tags: ["Food Filtration", "Food Safety"],
    title: "Unlocking Purity In Food Filtration",
    description:
      "How precision filters help safeguard taste and safety in food production.",
  },
  {
    id: 2,
    image: PharmaFlitrasation,
    tags: ["Pharma Filtration", "Pharma Safety"],
    title: "Pharma Filtration: Meeting Compliance",
    description:
      "Technologies that drive regulatory compliance and quality in pharmaceuticals.",
  },
  {
    id: 3,
    image: WaterSolution,
    tags: ["Water Filtration", "Water Safety"],
    title: "Water Solutions For A Sustainable Future",
    description:
      "Innovative filtration helping industries achieve cleaner, safer water.",
  },
];

const BlogCarousel = () => {
  return (
    <section className="bg-white text-center py-20 px-6 md:px-12">
    
      <span className="bg-[#027bbf] text-white text-sm font-semibold px-5 py-2 rounded-md">
        INSIGHTS & INNOVATIONS
      </span>

   
      <h2 className="text-3xl md:text-5xl font-bold mt-6 mb-3 text-[#000A10]">
        Latest From Our Blog
      </h2>

      <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto mb-12">
        Explore trends, tips, and expert views on filtration for every industry.
      </p>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <div className="bg-white shadow-md rounded-2xl overflow-hidden text-left hover:shadow-lg transition duration-300">
              
              <div className="h-[300px] w-full overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                />
              </div>

             
              <div className="p-6">
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-[#027bbf] text-xs font-semibold px-3 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

          
                <h3 className="text-lg font-semibold text-[#000A10] mb-2">
                  {blog.title}
                </h3>

             
                <p className="text-gray-600 text-sm leading-relaxed">
                  {blog.description}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* View All Button */}
      <div className="flex justify-center mt-6">
        <button className="bg-[#027bbf] text-white flex items-center gap-2 px-6 py-3 rounded-md hover:bg-[#01649b] transition font-medium">
          View All <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};

export default BlogCarousel;
