
// import { useState } from "react";
// import { IoMusicalNotesSharp } from "react-icons/io5";
// import { IoChevronDown } from "react-icons/io5";
// import { useNavigate } from "react-router-dom";
// import { Image } from "primereact/image";
// import Logoimg from "../assets/Images/Niranlogo.png";
// import { CiHeadphones } from "react-icons/ci";

// const Navbar = () => {
//   const [active, setActive] = useState("Home");
//   const [openDropdown, setOpenDropdown] = useState(false);
//   const navigate = useNavigate();

//   const menuItems = [
//     { label: "Home", path: "/" },
//     { label: "About", path: "/about" },
//     { label: "Products", path: "/products" },
//     { label: "Industries", path: "/industries" },
//     {
//       label: "Resources",path: "/resources",
//       items: [
//         { label: "Blogs", path: "/blogs" },
//         { label: "Newsletters", path: "/newsletters" },
//         { label: "Articles", path: "/articles" },
//       ],
//     },
//     { label: "Career", path: "/career" },
//   ];

//   const toggleDropdown = () => setOpenDropdown((prev) => !prev);

//   return (
//     <header className="w-full bg-white shadow-sm fixed  z-50">
//       <nav className=" px-2 sm:px-6 lg:px-6 flex items-center justify-between h-14">
       
//         <div
//           className="flex items-center cursor-pointer"
//           onClick={() => navigate("/")}
//         >
//           <Image
//             src={Logoimg}
//             alt="Niran Logo"
//             className="w-[160px] object-contain"
//           />
//         </div>

        
//         <ul className="hidden md:flex space-x-8 text-xs font-medium text-black  relative ">
//           {menuItems.map((item) => (
//             <li key={item.label} className="relative flex items-center ">
          
//               <button 
//                 onClick={() => {
//                   if (item.items) {
//                     toggleDropdown();
//                   } else {
//                     setActive(item.label);
//                     navigate(item.path);
//                     setOpenDropdown(false);
//                   }
//                 }}
//                 className={`uppercase cursor-pointer flex items-center gap-1 transition-colors duration-200 ${
//                   active === item.label
//                     ? "text-[#00669E]"
//                     : "hover:text-[#74bbe4]"
//                 }`}
//               >
//                 {item.label}
                
//                 {item.items && (
//                   <IoChevronDown
//                     className={`w-4 h-4 transition-transform duration-300 ${
//                       openDropdown ? "rotate-180" : ""
//                     }`}
//                   />
//                 )}
//               </button>

//               {item.items && openDropdown && (
//                 <ul className="absolute left-0 top-full mt-2  bg-white shadow-lg rounded-md py-2 z-50">
//                   {item.items.map((subItem) => (
//                     <li
//                       key={subItem.label}
//                       className="px-3 py-2 hover:bg-[#f0f8ff] text-sm text-gray-700"
//                       onClick={() => {
//                         navigate(subItem.path);
//                         setActive(subItem.label);
//                         setOpenDropdown(false);
//                       }}
//                     >
//                       {subItem.label}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}
//         </ul>

//         <button
//           onClick={() => navigate("/contact")}
//           className="flex items-center  space-x-1 border-1 cursor-pointer border-[#4885a3] bg-[#cce4ef] text-[#4885a3] p-1 px-2 rounded-full hover:bg-blue-700 hover:text-white transition"
//         >
         
//           <CiHeadphones className="w-4 h-4 text-[#4885a3]" />
//           <span className="text-xs font-medium   uppercase">Contact Us</span>
//         </button>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;
// import { useState } from "react";
// import { IoChevronDown, IoMenu, IoClose } from "react-icons/io5";
// import { CiHeadphones } from "react-icons/ci";
// import { useNavigate } from "react-router-dom";
// import { Image } from "primereact/image";
// import Logoimg from "../assets/Images/Niranlogo.png";

// const Navbar = () => {
//   const [active, setActive] = useState("Home");
//   const [openDropdown, setOpenDropdown] = useState(false);
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const menuItems = [
//     { label: "Home", path: "/" },
//     { label: "About", path: "/about" },
//     { label: "Products", path: "/products" },
//     { label: "Industries", path: "/industries" },
//     {
//       label: "Resources",
//       path: "/resources",
//       items: [
//         { label: "Blogs", path: "/blogs" },
//         { label: "Newsletters", path: "/newsletters" },
//         { label: "Articles", path: "/articles" },
//       ],
//     },
//     { label: "Career", path: "/career" },
//   ];

//   const toggleDropdown = () => setOpenDropdown((prev) => !prev);

//   return (
//     <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
//       <nav className="px-4 sm:px-6 lg:px-10 flex items-center justify-between h-16">
//         {/* LOGO */}
//         <div
//           className="flex items-center cursor-pointer"
//           onClick={() => navigate("/")}
//         >
//           <Image
//             src={Logoimg}
//             alt="Niran Logo"
//             className="w-[130px] sm:w-[150px] object-contain"
//           />
//         </div>

//         {/* DESKTOP MENU */}
//         <ul className="hidden md:flex space-x-8 text-sm font-medium text-black relative">
//           {menuItems.map((item) => (
//             <li key={item.label} className="relative flex items-center">
//               <button
//                 onClick={() => {
//                   if (item.items) toggleDropdown();
//                   else {
//                     setActive(item.label);
//                     navigate(item.path);
//                     setOpenDropdown(false);
//                   }
//                 }}
//                 className={`uppercase cursor-pointer flex items-center gap-1 transition-colors duration-200 ${
//                   active === item.label
//                     ? "text-[#00669E]"
//                     : "hover:text-[#74bbe4]"
//                 }`}
//               >
//                 {item.label}
//                 {item.items && (
//                   <IoChevronDown
//                     className={`w-4 h-4 transition-transform duration-300 ${
//                       openDropdown ? "rotate-180" : ""
//                     }`}
//                   />
//                 )}
//               </button>

//               {/* Dropdown Menu */}
//               {item.items && openDropdown && (
//                 <ul className="absolute left-0 top-full mt-2 bg-white shadow-lg rounded-md py-2 z-50">
//                   {item.items.map((subItem) => (
//                     <li
//                       key={subItem.label}
//                       className="px-4 py-2 hover:bg-[#f0f8ff] text-sm text-gray-700"
//                       onClick={() => {
//                         navigate(subItem.path);
//                         setActive(subItem.label);
//                         setOpenDropdown(false);
//                       }}
//                     >
//                       {subItem.label}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </li>
//           ))}
//         </ul>

//         {/* CONTACT BUTTON (Visible on all devices) */}
//         <div className="hidden md:block">
//           <button
//             onClick={() => navigate("/contact")}
//             className="flex items-center space-x-1 border border-[#4885a3] bg-[#cce4ef] text-[#4885a3] p-1 px-3 rounded-full hover:bg-blue-700 hover:text-white transition"
//           >
//             <CiHeadphones className="w-4 h-4" />
//             <span className="text-xs font-medium uppercase">Contact Us</span>
//           </button>
//         </div> 

//         {/* MOBILE MENU BUTTON */}
//         <button
//           onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//           className="md:hidden text-[#00669E] focus:outline-none"
//         >
//           {mobileMenuOpen ? (
//             <IoClose className="w-6 h-6" />
//           ) : (
//             <IoMenu className="w-6 h-6" />
//           )}
//         </button>
//       </nav>

//       {/* MOBILE MENU DROPDOWN */}
//       {mobileMenuOpen && (
//         <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
//           <ul className="flex flex-col space-y-1 p-4 text-sm font-medium text-gray-700">
//             {menuItems.map((item) => (
//               <li key={item.label}>
//                 {item.items ? (
//                   <>
//                     <button
//                       onClick={() =>
//                         setOpenDropdown(openDropdown === item.label ? false : item.label)
//                       }
//                       className="flex justify-between items-center w-full text-left uppercase py-2"
//                     >
//                       <span
//                         className={`${
//                           active === item.label ? "text-[#00669E]" : ""
//                         }`}
//                       >
//                         {item.label}
//                       </span>
//                       <IoChevronDown
//                         className={`w-4 h-4 transition-transform ${
//                           openDropdown === item.label ? "rotate-180" : ""
//                         }`}
//                       />
//                     </button>
//                     {openDropdown === item.label && (
//                       <ul className="pl-4 space-y-1">
//                         {item.items.map((subItem) => (
//                           <li
//                             key={subItem.label}
//                             className="py-1 text-gray-600 hover:text-[#00669E]"
//                             onClick={() => {
//                               navigate(subItem.path);
//                               setActive(subItem.label);
//                               setMobileMenuOpen(false);
//                               setOpenDropdown(false);
//                             }}
//                           >
//                             {subItem.label}
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </>
//                 ) : (
//                   <button
//                     onClick={() => {
//                       navigate(item.path);
//                       setActive(item.label);
//                       setMobileMenuOpen(false);
//                     }}
//                     className={`block w-full text-left uppercase py-2 ${
//                       active === item.label
//                         ? "text-[#00669E]"
//                         : "hover:text-[#74bbe4]"
//                     }`}
//                   >
//                     {item.label}
//                   </button>
//                 )}
//               </li>
//             ))}
//             <li>
//               <button
//                 onClick={() => {
//                   navigate("/contact");
//                   setMobileMenuOpen(false);
//                 }}
//                 className="flex items-center gap-2 border border-[#4885a3] bg-[#cce4ef] text-[#4885a3] w-full justify-center py-2 rounded-full mt-2 hover:bg-blue-700 hover:text-white transition"
//               >
//                 <CiHeadphones className="w-4 h-4" />
//                 <span className="text-xs font-medium uppercase">Contact Us</span>
//               </button>
//             </li>
//           </ul>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;



import { useState } from "react";
import { IoChevronDown, IoMenu, IoClose } from "react-icons/io5";
import { CiHeadphones } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { Image } from "primereact/image";
import Logoimg from "../assets/Images/Niranlogo.png";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  // 🔹 Make openDropdown hold either null or the label of the opened dropdown
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Products", path: "/products" },
    { label: "Industries", path: "/industries" },
    {
      label: "Resources",
      path: "/resources",
      items: [
        { label: "Blogs", path: "/blogs" },
        { label: "Newsletters", path: "/newsletters" },
        { label: "Articles", path: "/articles" },
      ],
    },
    { label: "Career", path: "/career" },
  ];

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  return (
    <header className="w-full bg-white shadow-sm fixed  z-50">
      <nav className="px-4 sm:px-14 lg:px-14 flex items-center justify-between h-14">
        {/* LOGO */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <Image
            src={Logoimg}
            alt="Niran Logo"
            className="w-[130px] sm:w-[150px] object-contain"
          />
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex space-x-6 text-[11.4px] font-[540] text-black relative">
          {menuItems.map((item) => (
            <li key={item.label} className="relative flex items-center">
              <button
                onClick={() => {
                  if (item.items) toggleDropdown(item.label);
                  else {
                    setActive(item.label);
                    navigate(item.path);
                    setOpenDropdown(null);
                  }
                }}
                className={`uppercase cursor-pointer flex items-center gap-1 transition-colors duration-200 ${
                  active === item.label
                    ? "text-[#00669E]"
                    : "hover:text-[#74bbe4]"
                }`}
              >
                {item.label}
                {item.items && (
                  <IoChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      openDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {item.items && openDropdown === item.label && (
                <ul className="absolute left-0 top-full mt-2 bg-white shadow-lg rounded-md py-2 z-50">
                  {item.items.map((subItem) => (
                    <li
                      key={subItem.label}
                      className="px-4 py-2 hover:bg-[#f0f8ff] text-sm text-gray-700"
                      onClick={() => {
                        navigate(subItem.path);
                        setActive(subItem.label);
                        setOpenDropdown(null);
                      }}
                    >
                      {subItem.label}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>


        <div className="hidden md:block">
          <button
            onClick={() => navigate("/contact")}
            className="flex items-center space-x-1 border border-[#4885a3] bg-[#E6F0F5] text-[#1874A7] p-1.5 px rounded-full cursor-pointer transition"
          >
            <CiHeadphones className="w-4 h-4" />
            <span className="text-[11.4px] font-[550] uppercase">Contact Us</span>
          </button>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#00669E] focus:outline-none"
        >
          {mobileMenuOpen ? (
            <IoClose className="w-6 h-6" />
          ) : (
            <IoMenu className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
          <ul className="flex flex-col space-y-1 p-4 text-xs font-medium text-gray-700">
            {menuItems.map((item) => (
              <li key={item.label}>
                {item.items ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.label ? null : item.label
                        )
                      }
                      className="flex justify-between items-center w-full text-left uppercase py-2"
                    >
                      <span
                        className={`${
                          active === item.label ? "text-[#00669E]" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                      <IoChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openDropdown === item.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openDropdown === item.label && (
                      <ul className="pl-4 space-y-1">
                        {item.items.map((subItem) => (
                          <li
                            key={subItem.label}
                            className="py-1 text-gray-600 hover:text-[#00669E]"
                            onClick={() => {
                              navigate(subItem.path);
                              setActive(subItem.label);
                              setMobileMenuOpen(false);
                              setOpenDropdown(null);
                            }}
                          >
                            {subItem.label}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <button
                    onClick={() => {
                      navigate(item.path);
                      setActive(item.label);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left uppercase py-2 ${
                      active === item.label
                        ? "text-[#00669E]"
                        : "hover:text-[#74bbe4]"
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}

            {/* CONTACT BUTTON (Mobile) */}
            <li>
              <button
                onClick={() => {
                  navigate("/contact");
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 border border-[#4885a3] bg-[#cce4ef] text-[#4885a3] w-full justify-center cursor-pointer  rounded-full mt-2 "
              >
                <CiHeadphones className="w-4 h-4" />
                <span className="text-xs font-[500]  cursor-pointer uppercase">Contact Us</span>
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
