import { Image } from 'primereact/image'
import Image1 from '../assets/Images/Image.jpg'
import redimg from '../assets/Images/redimg.png'
import Logo1 from '../assets/Images/Logo1.png'
import Person from '../assets/Images/Person.jpg'
import Herosection from '../assets/Images/Herosection.jpg'
import { GoTriangleLeft, GoTriangleRight } from "react-icons/go"
import AboutSection from '../Components/AboutSection'
import Carosals from '../Components/Carosals'
import Imgcard from '../Components/Imgcard'
import { Beaker, Package, Globe } from "lucide-react"
import Blogimg from "../assets/Images/Blogimg.jpg"
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { LuBellRing } from "react-icons/lu"
import Logo2 from "../assets/Images/Logo2.png"
import Logo3 from "../assets/Images/Logo3.png"
import Logo4 from "../assets/Images/Logo4.png"
import Logo5 from "../assets/Images/Logo5.png"
import Logo6 from "../assets/Images/Logo6.png"
import Logo7 from "../assets/Images/Logo7.png"
import Logo8 from "../assets/Images/Logo8.png"
import Logo9 from "../assets/Images/Logo9.png"
import Logo10 from "../assets/Images/Logo10.png"
import { CiFilter } from "react-icons/ci";
import { FaCalendarCheck } from "react-icons/fa";
import { GrDeliver } from "react-icons/gr";
import { AiFillCustomerService } from "react-icons/ai";
import Carosuals from '../Components/Carosuals'

import { FaBell, FaUsers, FaHourglassHalf, FaRegNewspaper } from "react-icons/fa";
import { Carousel } from "primereact/carousel";

import Solarpanel from'../assets/Images/Solarpanel.jpg'
import HeroCarousel from '../Components/HeroCarousel'


import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';


// import './styles.css';



// import required modules
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import { RiArrowRightUpFill } from 'react-icons/ri'


const strengths = [
  {
    title: 'Exceptional Filtration Performance',
    description: 'Clean, pure results for critical applications',
    icon: <CiFilter />,
  },
  {
    title: 'Regulatory Compliance',
    description: 'Solutions that meet the highest industry standards',
    icon: '🛡️',
  },
  {
    title: 'Customized Solutions',
    description: 'Tailored to your specific needs',
    icon: '🛠️',
  },
  {
    title: 'Reliable Technology',
    description: 'Ensuring product integrity and preventing contamination',
    icon: '💻',
  },
]

  const testimonials = [
    {
      title: "Unmatched Precision & Durability",
      review:
        "Niran’s filtration systems have dramatically improved our manufacturing process, <br/> delivering both exceptional product consistency and peace of mind. With their prompt support and robust products, we confidently meet every safety and quality audit.",
      name: "Kailash Ayer",
      role: "Operations Manager, FineFoods Pvt. Ltd.",
      image: Person,
    },
    {
      title: "Reliable & Innovative Partner",
      review:
        "We’ve worked with Niran for years, and their innovation never fails to impress. Their systems are efficient, user-friendly, and backed by excellent service.",
      name: "Sneha Patel",
      role: "Quality Head, AquaTech Industries",
      image: 'https://swiperjs.com/demos/images/nature-2.jpg',
    },
    {
      title: "Outstanding Service & Quality",
      review:
        "The performance and reliability of Niran’s products have exceeded our expectations. Their team’s expertise ensures smooth operations and zero downtime.",
      name: "Rohit Mehra",
      role: "Plant Supervisor, PureLife Beverages",
      image: 'https://swiperjs.com/demos/images/nature-1.jpg',
    },
  ];

const features = [
  {
    icon: <FaCalendarCheck className='w-10 h-10 text-white' />,
    title: "35+ Years, Leaders In Filtration",
    description: "Trusted expertise delivering consistent, proven filtration results.",
  },
  {
    icon: <Beaker className="w-10 h-10 text-white" />,
    title: "Inhouse R&D Capabilities",
    description: "Continuous innovation to create better filtration solutions.",
  },
  {
    icon: <GrDeliver className="w-10 h-10 text-white" />,
    title: "On-Time Delivery",
    description: "Reliable product delivery, always as promised.",
  },
  {
    icon: <Package className="w-10 h-10 text-white" />,
    title: "Offering Wide Range",
    description: "Filtration options for diverse applications and needs.",
  },
  {
    icon: <AiFillCustomerService className="w-10 h-10 text-white" />,
    title: "After Sales Service",
    description: "Dedicated support for every product, post-purchase.",
  },
  {
    icon: <Globe className="w-10 h-10 text-white" />,
    title: "Global Reach",
    description: "Serving customers worldwide with trusted filtration solutions.",
  },
]


const clients = [Logo1, Logo2, Logo3, Logo4, Logo5, Logo6, Logo7, Logo8, Logo9, Logo10]


const Newsletter = [
  {
    icon: <FaRegNewspaper className="text-[#0077B6] text-2xl" />,
    title: "Regular Updates",
    description: "Latest solar market trends & pricing updates",
  },
  {
    icon: <FaBell className="text-[#0077B6] text-2xl" />,
    title: "Expert Tips",
    description: "Guidance from filtration industry professionals.",
  },
  {
    icon: <FaHourglassHalf className="text-[#0077B6] text-2xl" />,
    title: "Early Access",
    description: "Discover new products before anyone else.",
  },
  {
    icon: <FaUsers className="text-[#0077B6] text-2xl" />,
    title: "Community Perks",
    description: "Unlock subscriber-only offers and invites.",
  },
];

const Homepage = () => {
  return (
    <div>


<HeroCarousel/>

      <AboutSection />
      <Carosals />
      <Imgcard />


      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 px-16 py-10 bg-white items-center mt-8">
        <div>
          <Image
            src={Image1}
            alt="Team unity"
            preview={false}
            imageClassName="w-[700px] h-[500px] object-cover rounded-2xl "
          />
        </div>

        <div>
          <span className="bg-[#00669E] text-white text-xs px-4 py-2 font-Manrope font-medium uppercase inline-block mb-4 rounded">
            Why Choose Us
          </span>
          <h1 className="text-4xl font-Manrope font-[600] mb-4">Our Strengths</h1>
          <p className="text-gray-600 font-Manrope   text-md mb-5 leading-7">
            Legacy expertise, advanced R&D, certifications, and customer-focused
            solutions drive our filtration leadership.
          </p>

          <ul className="space-y-6">
            {strengths.map(({ title, description, icon }) => (
              <li key={title} className="flex items-start  gap-4  leading-7 ">
                <span className="text-[#00669E] text-2xl ">{icon}</span>
                <div>
                  <p className="font-[470]  leading-8 font-Manrope text-md  leading-7">{title}</p>
                  <p className="text-gray-600 text-sm font-Manrope">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>


      <section
        className="relative bg-cover bg-center bg-no-repeat  mt-7 text-white py-19 px-6 md:px-16 "
        style={{
          backgroundImage: `linear-gradient(0deg, rgba(3, 25, 37, 0.01) 41.94%, #031925 100%), url(${Blogimg})`,
        }}
      >
        <div className="relative z-10 text-center">
          <span className="bg-[#00669E] text-white text-xs font-[440] px-3 py-2 rounded-md">
            BUILT ON TRUST & INNOVATION
          </span>

          <p className="text-4xl md:text-4xl font-medium font-Manrope mt-6 mb-4 tracking-normal">Brand Features</p>

          <p className="text-base md:text-md max-w-2xl mx-auto text-gray-200 leading-relaxed mb-14">
            Our brand stands for legacy expertise, modern technology, and a relentless pursuit
           <br/> of excellence in filtration.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            {features.map((feature, index) => (
              <div
                key={index}
                className="border border-white/20     backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center text-center  transition duration-300 w-[370px] h-[230px]"
              >
                <div className="bg-[#262D32] h-[60px] w-[60px]  mt-5 rounded-full flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <p className="text-xl   mb-3 font-Manrope">{feature.title}</p>
                <p className="text-gray-300  font-[400]  tracking-wider text-xs font-Manrope">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Carosuals />

      <section className="bg-white py-15 px-4 md:px-10 lg:px-20 w-full">

        <div className="flex justify-center w-full">
          <button className="bg-[#00669E] font-[500] text-white px-5 py-2 rounded-md text-xs font-Manrope uppercase tracking-wide">
            Stay Informed
          </button>
        </div>


        <h1 className="text-4xl md:text-4xl  font-Manrope font-[600]  text-center text-[#0A0A0A] mt-6  w-full">
          Join Our Newsletter
        </h1>


        <p className="text-[#3F474C] text-center  mt-4 text-md font-Manrope leading-relaxed">
          Get expert tips, industry insights, and the latest filtration news in your inbox—sign up <br></br> now!
        </p>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-10">
  {Newsletter.map((feature, index) => (
    <div
      key={index}
      className="bg-[#FCFDFF] hover:bg-[#F9FBFE] transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl flex items-center gap-3 p-3 border border-[#ECECEE] h-[110px] w-full"
    >

      {/* Icon Circle */}
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#E8F2FF] shrink-0">
        {feature.icon}
      </div>

      {/* Text Section */}
      <div className="text-left">
        <h4 className="text-[14px] font-PlusJakartaSans font-[550] text-[#0A0A0A] mb-1">
          {feature.title}
        </h4>
        <p className="text-[#4B5575] text-[10px]   font-[300]  leading-snug font-Manrope">
          {feature.description}
        </p>
      </div>
    </div>
  ))}
</div>

      </section>


      
{/* email section start */}


<section className="relative text-white   px-14 md:px-18 lg:px-20 rounded-xl flex flex-col md:flex-row items-center justify-center gap-10 overflow-hidden   h-[420px]">

  <div
    className="absolute inset-0 px-6 py-16 md:px-12 lg:px-20  scale-x-[-1]"
    style={{
      backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 1, 2, 0.9)), url(${Solarpanel})`,
      backgroundSize: "cover",
      backgroundPosition: "center "
    }}
  ></div>
 
  <div className="relative z-10 flex flex-col   items-center justify-center mt-4 left-3 md:flex-row w-[900px] gap-8">
    <div className="flex flex-col items-center">
      <div className="rounded-lg p-4 w-84 relative ">
        <Image
          className="imageFlip h-[200px]"
          src={redimg}
          alt="Flipped image"
        />
      </div>
    </div>

    <div className="flex-1  w-full">
      <label className="block text-sm font-[450]   mb-2 font-Manrope">
        Email Address
      </label>
      <div className="p-inputgroup flex-1  ">
        <InputText
          placeholder="Enter your Email Address"
          className="text-md placeholder:text-sm"
        />
        <Button className="bg-[#00A5FF] p-3 flex items-center justify-center">
          <p className="flex gap-2 p-1 text-sm  font-Manrope font-[350]">
            Subscribe <LuBellRing size={20} className="mt-1" />
          </p>
        </Button>
      </div>
      <p className="text-sm text-gray-300 mt-3">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  </div>
</section> 




      <section className="bg-[#00669E] text-white py-11">
        <div className="  text-center">
          <p className="text-xs font-[500] tracking-widest mb-2 uppercase">
            Trusted by Leading Brands
          </p>
          <p className="text-2xl md:text-4xl font-[500] mt-5">Our Client</p>
          <p className="text-md md:text-md text-white/90  leading-9  mt-4 max-w-2xl mx-auto">
            NIRAN partners with top organizations across food, pharma, water, and more—
            delivering proven filtration solutions that drive success and lasting relationships.
          </p>


          <div className="relative w-full overflow-hidden mt-11">
          
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#00669E] to-transparent pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#00669E] to-transparent pointer-events-none"></div>

           
            <div className="flex w-max animate-scroll gap-10">
              {clients.concat(clients).map((logo, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl w-30 h-30 flex items-center justify-center transition duration-300 shrink-0 hover:bg-white/20"
                >
                  <img
                    src={logo}
                    alt="client logo"
                    className="w-15 h-15 object-contain"
                  />




                </div>
              ))}
            </div>
          </div>
 <div className="flex justify-center mt-12">
          <a
            href="/blogs"
            className="flex gap-2 bg-white text-[15px] font-[600] text-black cursor-pointer py-3 px-7 rounded-lg"
          >
            View All
            <RiArrowRightUpFill size={20} />
          </a>
        </div>

        </div>
      </section>




<section className="py-17 px-20 md:px-18 bg-[#F1F1F1]">
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-block bg-[#00669E] text-white text-xs font-[400] px-4 py-2 rounded mb-4 uppercase tracking-wide">
          Clients Speak
        </div>
        <h3 className="text-2xl md:text-4xl font-Manrope font-[560] text-[#1A1A1A] mb-2">
          What Our Partners Say
        </h3>
        <p className="text-gray-600 mt-4 text-md">
          Real-world success, trusted results—hear from those we serve.
        </p>
      </div>

<div className="relative bg-[#FFFFFF] h-[400px] w-full mt-14 rounded-2xl">

<Swiper
  spaceBetween={30}
  effect="fade"
  fadeEffect={{ crossFade: true }}
  pagination={{ clickable: true }}
  modules={[EffectFade, Navigation, Pagination, Autoplay]}
  autoplay={{
    delay: 5000, // 5 seconds between slides
    disableOnInteraction: false, // keeps autoplay running even after user clicks
  }}
  speed={1200} // fade duration (in ms)
  className="mySwiper relative"
>
  {testimonials.map((item, index) => (
    <SwiperSlide
      key={index}
      className="!flex !justify-center !items-center relative !h-full overflow-hidden"
    >
      {/* White background to hide previous slide */}
      {/* <div className="absolute inset-0 bg-white z-0"></div> */}

      <div className="w-full grid md:grid-cols-4 items-center px-8 relative z-10 testimonialContainer">
        {/* === Left Text Section === */}
        <div className="md:col-span-3 rounded-2xl p-10 !pr-0">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-5 h-5 text-[#00669E]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>

          <h3 className="text-3xl font-semibold text-[#0A0A0A] mt-4 font-Manrope">
            {item.title}
          </h3>
          <p className="text-md text-[#4B5563] leading-relaxed mt-4 font-Manrope">
            {item.review}
          </p>

          <hr className="border-gray-200 my-7" />

          <p className="font-semibold text-[#0A0A0A] font-Manrope">
            {item.name}
          </p>
          <p className="text-[#00669E] text-sm font-Manrope">{item.role}</p>
        </div>

        {/* === Right Image Section === */}
        <div className="md:col-span-1 relative flex justify-center items-center">
          <div className="relative top- rounded-2xl overflow-hidden shadow-lg z-50">
            <img
              src={item.image}
              alt={item.name}
              className="w-[320px] h-[330px] object-cover rounded-2xl transition-transform duration-[4000ms] ease-in-out swiper-zoom"
            />
          </div>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>
</div>
    </section>
    </div>

  )
}

export default Homepage
