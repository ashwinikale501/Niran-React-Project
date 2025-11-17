
import React from "react";
import { ArrowUpRight } from "lucide-react";
import Proplyene from "../assets/Images/Proplyene.png";
import Cartride from "../assets/Images/Cartride.png";
import Lenticules from "../assets/Images/Lenticules.png";
import Hydropholic from "../assets/Images/Hydropholic.png";
import { useNavigate } from "react-router-dom";
const products = [
  { label: "Melt Blown Cartridge", image: Proplyene },
  { label: "Pleated Cartridge", image: Cartride },
  { label: "Depth Filter Pads", image: Lenticules },
  { label: "Lenticules", image: Hydropholic },
];



const ProductsSection = () => {



  const navigate = useNavigate();

  // 🔹 Function to handle card click
  const handleView = (label) => {
    const slug = label.toLowerCase().replace(/\s+/g, "-");
    navigate(`/products/${slug}`);
  };




  return (


    <section className="bg-[#F1F1F1]   text-white py-11 px-6 md:px-12 mt-9">
      
      <div className="text-center mt-4">
        <span className="bg-[#00669E] text-white text-xs font-[400] px-3 py-2  rounded-md">
          ENGINEERED FOR EVERY NEED
        </span>

        <p className="text-4xl md:text-4xl font-[600]  text-black mt-4">Products</p>

        <p className="font-[420] md:text-md text-[#6B6B6B] leading-relaxed mt-2 leading-2 text-center">
        Innovative filters for food, pharma, and water—precision-built for performance, safety, and <br/>reliability in every application.Here’s the content for the "Our Products" section:
</p>


      </div>

      <div className=" py-14">
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-14  left-5  relative mt-2 ">
                  {products.map((item) => (
                    <div
                      key={item.label}
                      onClick={() => handleView(item.label)}


                      className="group rounded-3xl   relative cursor-pointer">
                      <div className="w-[280px] h-[190px] bg-white absolute left-[-10px] top-0 transition-all duration-500 group-hover:bg-black rounded-2xl"></div>
                      <div className="relative h-[200px] w-[270px] bg-gradient-to-b from-[#027bbf] via-[#085480] to-[#024064] flex justify-center items-center top-4 rounded-t-2xl">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="w-[130px] object-contain transition-transform duration-500 scale-150 group-hover:scale-200"
                        />
                      </div>

                      <div className="rounded-b-2xl  bg-white px-4 py-4 mt-3 w-[270px]">
                        <h1 className="font-[500] text-md  text-gray-900">
                          {item.label}
                        </h1>
                        <div className="bg-[#00669E] mt-2 text-white rounded-full h-8 w-8 flex items-center justify-center hover:bg-[#004d7a] group-hover:bg-black transition">
                          <ArrowUpRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
      </div>
    </section>
  );
};

export default ProductsSection;
