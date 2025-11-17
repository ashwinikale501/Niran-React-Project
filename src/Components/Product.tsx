// // AboutUs.tsx
// import React from 'react';
// import { Image } from 'primereact/image';

// import Productimg from'../assets/Images/Productimg.jpg'
// const Product = () => {
//   return (
//     <section className="relative w-full h-[500px] md:h-[400px] overflow-hidden">
//       {/* Background Image */}
//       <Image
//         src={Productimg}
//         alt="Team collaboration"
//         className="absolute inset-0 w-full h-full object-cover "
//       />

//       {/* Dark Blue Overlay */}
//       <div className="absolute inset-0 bg-opacity-80 z-10" />

//       {/* Content */}
//       <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white mt-9 ">
//         <h2 className="text-2xl md:text-3xl font-bold mb-2">Products</h2>
//         <p className="text-md md:text-base text-gray-300">/Products</p>
//       </div>
//     </section>
//   );
// };

// export default Product;



import React from "react";
import { Image } from "primereact/image";
import { IoHomeOutline } from "react-icons/io5"; // ✅ Example icon (you can change it)
import Productimg from "../assets/Images/Productimg.jpg";
import { RiHome2Line } from "react-icons/ri";

const Product = () => {
  return (
    <section className="relative w-full h-[400px] md:h-[380px] overflow-hidden">
    
      <Image
        src={Productimg}
        alt="Products background"
        className="absolute inset-0 w-full h-full object-cover"
      />

     
      <div className="absolute inset-0 bg-gradient-to-r from-[#003459]/90 via-[#003459]/60 to-transparent z-10 " />

    
      <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white top-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-2 uppercase">
          PRODUCTS
        </h2>

       
       <div className="flex items-center space-x-2 text-gray-300 ">
                         <RiHome2Line className="text-[#74bbe4] w-5 h-5" />
                         <p className="text-md md:text-base">/ Product Us</p>
                       </div>
      </div>
    </section>
  );
};

export default Product;
