import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Image } from "primereact/image";
import { RiArrowRightUpFill, RiHome2Line } from "react-icons/ri";

import Blogimgs from "../assets/Images/Blogimgs.jpg";
import FoodFiltresation from "../assets/Images/FoodFiltresation.jpg";
import PharmaFlitrasation from "../assets/Images/PharmaFlitrasation.jpg";
import WaterSolution from "../assets/Images/WaterSolution.jpg";

const BlogSection = () => {
  const navigate = useNavigate();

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
  ];

  const categories = ["ALL", "FILTRATION", "SAFETY", "PHARMA"];
  const [active, setActive] = useState("ALL");

  return (
    <div>
      {/* HEADER SECTION */}
      <section className="relative w-full h-[240px] sm:h-[300px] md:h-[380px] overflow-hidden">
        <Image
          src={Blogimgs}
          alt="Products background"
          imageClassName="absolute inset-0 w-full h-full object-cover object-center"
          className="w-full h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#003459]/90 via-[#003459]/60 to-transparent z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full px-4 sm:px-8 md:px-20 text-white">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 uppercase">
            Blogs
          </h2>

          <div className="flex items-center gap-2 text-gray-300">
            <RiHome2Line className="text-[#74bbe4] w-5 h-5" />
            <p className="text-sm sm:text-base text-gray-300">/ Blogs</p>
          </div>
        </div>
      </section>

      {/* BLOG SECTION */}
      <section className="bg-[#F1F1F1] py-16 px-4 md:px-10 lg:px-20 text-center">
        <div className="flex flex-col items-center mb-12">
          <span className="px-4 py-2 font-manrope text-xs font-[400] bg-[#00669E] text-white rounded-md uppercase">
            Insights & Innovations
          </span>

          <p className="text-2xl lg:text-4xl font-[600] font-manrope my-3">
            Latest From Our Blog
          </p>

          <p className="text-gray-500 mb-10 font-manrope">
            Explore trends, tips, and expert views on filtration for every
            industry.
          </p>

          {/* CATEGORY TABS */}
          <div className="flex items-center gap-2 bg-[#F1F1F1] p-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setActive(item)}
                className={`px-3 py-3 rounded-md text-sm font-[550] transition-all duration-200 ${
                  active === item
                    ? "bg-[#00669E] text-white shadow"
                    : "bg-[#F1F1F1] text-black border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* BLOG CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 justify-center w-full">
          {blogs.map((blog) => (
            <div
              key={blog.slug}
              onClick={() => navigate(`/blogs/${blog.slug}`)}
              className="relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition duration-300 cursor-pointer bg-white group"
            >
              <div className="relative overflow-hidden rounded-t-2xl">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-[480px] h-[400px] object-cover transition-transform duration-500 group-hover:scale-115"
                />

                <div className="absolute inset-0 bottom-36 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white rounded-full p-4 shadow-lg">
                    <RiArrowRightUpFill className="text-[#0077B6] text-2xl" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-0 left-2 right-2 bg-white p-10 rounded-t-xl shadow-md text-left">
                <div className="flex flex-wrap gap-2 mb-2">
                  {blog.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-[#E8F2FF] text-[#0077B6] text-sm font-Manrope font-medium px-3 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-md font-Manrope font-medium text-[#0A0A0A] mb-1">
                  {blog.title}
                </h3>

                <p className="text-[#585858] text-sm leading-relaxed">
                  {blog.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogSection;
