
import React from "react";
import { useParams } from "react-router-dom";
import { Image } from "primereact/image";
import { IoHomeOutline } from "react-icons/io5";
import Blogimgs from "../assets/Images/Blogimgs.jpg";
import FoodFiltresation from "../assets/Images/FoodFiltresation.jpg";
import PharmaFlitrasation from "../assets/Images/PharmaFlitrasation.jpg";
import WaterSolution from "../assets/Images/WaterSolution.jpg";
import { RiHome2Line } from "react-icons/ri";


const BlogDetailsPage = () => {
  const { slug } = useParams();

const recentPosts = [
  {
    title: "Pharma Filtration: Meeting Compliance Standards",
    desc: "Everything you need to know about pharma filtration...",
    image: PharmaFlitrasation,
  },
  {
    title: "Water Solutions for a Sustainable Future",
    desc: "Innovative filtration helping industries achieve...",
   image: WaterSolution,
  },
  {
    title: "Unlocking Purity in Food Filtration",
    desc: "How precision filters help safeguard taste and quality...",
    image: FoodFiltresation,
  },
];

const categories = [
  { label: "Water Safety", count: 3 },
  { label: "Pharma Safety", count: 8 },
  { label: "Food Filtration", count: 12 },
  { label: "Pharma Filtration", count: 6 },
  { label: "Water Filtration", count: 16 },
];




  return (
    <div>
      <section className="relative w-full h-[450px] md:h-[400px] overflow-hidden">
          <Image
                  src={Blogimgs}
                  alt="Products background"
                  imageClassName="absolute inset-0 w-full h-full object-cover object-center"
                  className="w-full h-full"
                />
        
        <div className="absolute inset-0 bg-gradient-to-r from-[#003459]/90 via-[#003459]/60 to-transparent z-10 " />
        <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white top-10">
          <h2 className="text-2xl md:text-[28px] font-bold mb-2 uppercase">Unlocking Purity in Food Filtration</h2>
          <div className="flex items-center space-x-2 text-gray-300 ">
                                         <RiHome2Line className="text-[#0483CB] w-5 h-5" />
                                         <p className="text-XL font-Manrope font-medium text-[#0483CB] md:text-base">/ Blogs</p>
                                         <p className="text-xl font-Manrope font-medium text-[#0483CB]  md:text-base">/ Blog Details</p>
                                         <p className="text-xl font-Manrope font-medium  md:text-base">/ Unlocking Purity in Food Filtration</p>
                                       </div>
        </div>
      </section>




      <div className="bg-white text-gray-800 font-sans">
    
   

  
      <div className="w-full  py-14 px-4 md:px-10 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-9">
        
        <aside className="md:col-span-1 space-y-14">
        
         
        <div>
  
  <p className="text-xl font-['Plus Jakarta Sans'] font-medium mb-6 capitalize">
    Recent Posts
  </p>


  <div className="space-y-7">
    {recentPosts.map((post, index) => (
      <div
        key={index}
        className="flex items-start gap-4 border-b border-gray-200 pb-4"
      >
        <img
          src={post.image}
          alt={post.title}
          className="w-12 h-12 rounded-md object-cover"
        />
        <div>
          <h3 className="text-sm font-medium text-[#000A10] leading-tight">
            {post.title.length > 33 ? post.title.slice(0, 33) + "..." : post.title}
          </h3>
          <p className="text-md font-['Plus Jakarta Sans'] text-gray-500 mt-1 leading-snug">
            {post.desc.length > 33 ? post.desc.slice(0, 33) + "..." : post.desc}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>
 

      <div>
        <p className="text-2xl font-[420]   font-Plus Jakarta Sans text-[#000A10] mb-4">Categories</p>
        <ul className="space-y-2">
          {categories.map((cat, index) => (
            <li key={index} className="flex justify-between text-sm font-[440]  capitalize transition">
              <span>{cat.label}</span>
              <span className="text-blue-600 capitalize">({cat.count})</span>
            </li>
          ))}
        </ul>
      </div>


        </aside>

    
        <main className="md:col-span-2 space-y-4">
        <div className="w-full  p-4 text-[#000A10] ">
   
      <h1 className="text-4xl md:text-[38px] font-semibold text-center">
        Unlocking Purity in Food Filtration
      </h1>

      <div >
        <img
          src={ FoodFiltresation}
          alt="Food Filtration Process"
          className="w-full h-[300px] rounded-lg object-cover mt-7"
        />
      </div>


      <p className="text-gray-500 text-[16px] font-[400]  leading-7 mt-8">
        In today’s competitive food industry, purity and safety are non-negotiable. Contaminants,
        even at trace amounts, can tarnish brand reputation and risk consumer health. Modern food
        manufacturers must go beyond conventional cleaning and adopt advanced filtration as their
        first line of defense—unlocking a new standard for product integrity.
      </p>


      <p className="text-xl font-[500] mt-4">
        Why Filtration is Mission–Critical in Food Manufacturing
      </p>


      <p className="text-gray-500 font-[400] text-[15px] leading-relaxed mt-4">
        Filtration does more than just separate solids from liquids. It safeguards every step of
        food processing:
      </p>


      <ul className="list-disc pl-6 text-gray-700 space-y-2 leading-6 mt-4">
        <li className="text-[15px]">
          <strong className="text-sm font-medium text-black">Microbial Control:</strong> Fine filtration traps bacteria, yeast, and molds before
          they can spoil product batches.
        </li>
        <li className="text-[15px]" >
          <strong className="text-sm font-medium text-black">Particulate Removal:</strong> From juices to dairy and oils, removing unwanted
          particles ensures consistent quality and texture.
        </li>
        <li className="text-[15px]">
          <strong className="text-sm font-medium text-black">Chemical Purity:</strong> Filters help eliminate unwanted color, odor, and chemical
          residues for a pure, authentic end product.
        </li>
      </ul>


      <p className="text-gray-700  text-[14px] leading-relaxed mb-6">
        With global regulations tightening and consumer expectations rising, food filtration is no
        longer optional—it is central to compliance and customer trust.
      </p>

 <p className="text-2xl font-semibold mt-3">
       Conclusion: Investing in Peace of Mind
      </p>


      <p className="text-gray-700  text-[15px] leading-relaxed mt-4">
        In the race to deliver safe, appealing products to market, food filtration is your silent
        workhorse—removing what you don’t want, preserving what you do. Unlocking purity is about
        smarter processes, not just cleaner food. By investing in next-level filtration, you invest
        in your brand, your consumers, and a healthier future.
      </p>

    
      <p className="font-semibold text-[18px] mt-4 text-[#000A10]">
        Need tailored advice for your facility? Talk to the NIRAN experts and unlock the purity
        potential of your voice.
      </p>
    </div>
        </main>
      </div>
    </div>

    
    </div>
  );
};

export default BlogDetailsPage;
