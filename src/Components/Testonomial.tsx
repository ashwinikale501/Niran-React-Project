// import React from "react";
// import { Star } from "lucide-react";
// import Image from "next/mage"; // or <img> if you’re not using Next.js
// import person from "../assets/Images/person.jpg"; // replace with your actual image path

// const TestimonialCard = () => {
//   return (
//     <section className="flex flex-col md:flex-row bg-white rounded-2xl shadow-md overflow-hidden max-w-5xl mx-auto my-10">
//       {/* Left Section (Text) */}
//       <div className="flex-1 p-8 md:p-12">
//         {/* Stars */}
//         <div className="flex mb-4 text-[#00A5FF]">
//           {Array(5)
//             .fill()
//             .map((_, i) => (
//               <Star key={i} size={20} fill="#00A5FF" stroke="#00A5FF" />
//             ))}
//         </div>

//         {/* Title */}
//         <h2 className="text-2xl font-semibold text-gray-900 mb-4">
//           Unmatched Precision & Durability
//         </h2>

//         {/* Description */}
//         <p className="text-gray-600 mb-6 leading-relaxed">
//           Niran’s filtration systems have dramatically improved our
//           manufacturing process, delivering both exceptional product
//           consistency and peace of mind. With their prompt support and robust
//           products, we confidently meet every safety and quality audit.
//         </p>

//         <hr className="mb-4" />

//         {/* Author Info */}
//         <div>
//           <p className="font-semibold text-gray-900">Kailash Ayer</p>
//           <p className="text-[#00A5FF] text-sm">
//             Operations Manager, FineFoods Pvt. Ltd.
//           </p>
//         </div>
//       </div>

//       {/* Right Section (Image) */}
//       <div className="relative flex justify-center items-center bg-[#0078B7] md:w-[300px]">
//         <div className="rounded-xl overflow-hidden m-6 md:m-8 bg-white">
//           <Image
//             src={person}
//             alt="Client"
//             className="w-[250px] h-[250px] object-cover rounded-lg"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialCard;
// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
// import "swiper/css/pagination";
// import { Pagination, Autoplay } from "swiper/modules";
// import { FaStar } from "react-icons/fa";

// const testimonials = [
//   {
//     name: "Kailash Ayer",
//     position: "Operations Manager, FineFoods Pvt. Ltd.",
//     feedback:
//       "Niran’s filtration systems have dramatically improved our manufacturing process, delivering both exceptional product consistency and peace of mind. With their prompt support and robust products, we confidently meet every safety and quality audit.",
//     image: "/Images/testimonial1.jpg",
//   },
//   {
//     name: "Priya Sharma",
//     position: "Quality Head, AquaPure Ltd.",
//     feedback:
//       "We’ve experienced consistent performance with Niran’s filtration units. Their products stand out for their reliability and efficiency, making our operations smoother than ever before.",
//     image: "/Images/testimonial2.jpg",
//   },
//   {
//     name: "Ravi Kumar",
//     position: "Production Manager, NutriPack Pvt. Ltd.",
//     feedback:
//       "From installation to after-sales, the Niran team has been exceptional. The filters deliver great durability and purity, ensuring our production runs without interruptions.",
//     image: "/Images/testimonial3.jpg",
//   },
// ];

// const TestimonialCarousel = () => {
//   return (
//     <section className="relative bg-[#F5F7FA] py-16 px-6 md:px-20 overflow-hidden">
//       {/* Fixed Background Div with ::before and ::after */}
//       <div className="relative max-w-6xl mx-auto">
//         <div className="relative bg-white rounded-2xl shadow-md overflow-hidden p-10 md:p-16 flex flex-col md:flex-row items-center justify-between">
//           <Swiper
//             slidesPerView={1}
//             pagination={{ clickable: true }}
//             autoplay={{ delay: 5000 }}
//             modules={[Pagination, Autoplay]}
//             className="w-full"
//           >
//             {testimonials.map((item, index) => (
//               <SwiperSlide key={index}>
//                 <div className="flex flex-col md:flex-row items-center gap-8 relative">
//                   {/* Left Side — Text Content */}
//                   <div className="flex-1 text-left">
//                     {/* Stars */}
//                     <div className="flex text-[#0077B6] mb-3">
//                       {[...Array(5)].map((_, i) => (
//                         <FaStar key={i} />
//                       ))}
//                     </div>

//                     {/* Title */}
//                     <h3 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] mb-3">
//                       Unmatched Precision & Durability
//                     </h3>

//                     {/* Feedback */}
//                     <p className="text-[#4B5563] leading-relaxed mb-6">
//                       {item.feedback}
//                     </p>

//                     {/* Name & Role */}
//                     <h4 className="font-bold text-[#0A0A0A]">
//                       {item.name}
//                     </h4>
//                     <p className="text-[#0077B6] text-sm font-medium">
//                       {item.position}
//                     </p>
//                   </div>

//                   {/* Right Side — Image with Blue Background using ::before */}
//                   <div className="relative w-[250px] h-[250px] flex-shrink-0">
//                     <div className="absolute inset-0 rounded-lg bg-[#00669E] translate-x-4 translate-y-4"></div>
//                     <img
//                       src={item.image}
//                       alt={item.name}
//                       className="relative z-10 rounded-lg w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialCarousel;
