
import React, { useEffect, useState } from "react";
import { MapPin, Clock, ArrowUpRight, Play } from "lucide-react";
import { Image } from "primereact/image";
import Carrersection from "../assets/Images/Careersection.jpg";
import Carrerpage from "../assets/Images/Carrerpage.jpg";
import TeamImg from "../assets/Images/TeamImg.jpg";
import Personss from "../assets/Images/Personss.jpg";
import Personss2 from "../assets/Images/Personss2.jpg";
import Personss3 from "../assets/Images/Personss3.jpg";
import Personss4 from "../assets/Images/Personss4.jpg";
import { RiHome2Line } from "react-icons/ri";
import { FaCheck } from "react-icons/fa";
import { CiCircleCheck } from "react-icons/ci";

const jobs = [
  {
    title: "Filtration Systems Engineer",
    role: "Engineer",
    location: "Mumbai, MH, India",
    type: "Full time",
    tags: ["2yr Experience Required"],
    salary: ["Salary Between 45-50k"],
  },
  {
    title: "Quality Assurance Specialist",
    role: "Specialist",
    location: "Pune, MH, India",
    type: "Full time",
    tags: ["2yr Experience Required"],
    salary: ["Salary Between 45-50k"],
  },
  {
    title: "Business Development Manager",
    role: "Manager",
    location: "Pan-India",
    type: "Full time",
    tags: ["2yr Experience Required"],
    salary: ["Salary Between 45-50k"],
  },
];

const teamMembers = [
  { name: "Mr. Lancelot Joseph", role: "Hon. Secretary", image: Personss },
  { name: "Mr. Vere Carneiro", role: "Hon. Treasurer", image: Personss2 },
  { name: "Mr. Rudolf Woodman", role: "Director", image: Personss3 },
  { name: "Mr. Lancelot Joseph", role: "Director", image: Personss4 },
];




function Careerpage() {
  const images = [TeamImg, TeamImg, TeamImg];
  const [current, setCurrent] = useState(0);

const [showForm, setShowForm] = useState(false);
const [selectedJob, setSelectedJob] = useState(null);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const categories = ["ALL", "Filtration", "Specialist", "Management"];
  const [active, setActive] = useState("ALL");

  return (
    <div>
      {/* Hero Section */}
      <section className="relative w-full h-[240px] sm:h-[300px] md:h-[380px] overflow-hidden">
        <Image
          src={Carrerpage}
          alt="Products background"
          imageClassName="absolute inset-0 w-full h-full object-cover object-center"
          className="w-full h-full"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#003459]/90 via-[#003459]/60 to-transparent z-10" />

        <div className="relative z-20 flex flex-col justify-center h-full px-4 sm:px-8 md:px-20 text-white mt-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 uppercase">
            Career
          </h2>

          <div className="flex items-center gap-2 text-gray-300">
            <RiHome2Line className="text-[#74bbe4] w-5 h-5" />
            <p className="text-sm sm:text-base text-gray-300">/ career</p>
          </div>
        </div>
      </section>

      {/* Job Section */}
      <section className="bg-white py-12 mt-4 px-4 md:px-8 lg:px-8">
        <div className="text-center mb-10">
          <button className="bg-[#00669E] text-white text-[12px] font-medium px-4 py-2 rounded-md ">
            JOB OPPORTUNITIES
          </button>
          <h3 className="text-3xl md:text-[37px] font-[550] text-gray-900 mt-3">
            Current Openings
          </h3>
          <p className="text-[#585858] font-[430] mt-3 max-w-2xl mx-auto ">
            Join an innovative team committed to advancing filtration technology
            and making a difference in global safety and quality.
          </p>
        </div>

        <div className="flex items-center gap-2 justify-center tracking-[3%] uppercase p-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-3 py-3 rounded-md text-[15px] font-Manrope  font-[500] uppercase transition-all duration-200 ${
                active === item
                  ? "bg-[#00669E] text-white shadow"
                  : "bg-[#F1F1F1] text-black border border-gray-200 hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Job Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-9">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#E6F0F5] text-[#0078D4]">
                  <i className="pi pi-user text-xs"></i>
                </div>
                <p className="text-[12px] font-Manrope font-[500] text-black">
                  {job.role}
                </p>
              </div> 

              <h3 className="text-[18px] font-Manrope  leading-2 font-semibold text-gray-900  mt-4">
                {job.title}
              </h3>

              <div className="flex items-center text-gray-600 text-sm mb-3 space-x-2">
                <MapPin size={12} className="mt-3" />
                <span className="text-black font-[500]  text-[12px]  font-Manrope mt-3">{job.location}</span>
                <Clock size={12} className="text-black mt-3" />
                <span className="text-black font-[500]  text-[12px]  font-Manrope mt-3">{job.type}</span>
              </div>

      
              <div className="flex flex-wrap gap-2 mt-5 ">
  {job.tags.map((tag, i) => (
    <span
      key={i}
      className="flex items-center gap-1 text-black font-Manrope text-xs font-medium mt-2 rounded-md"
    >
      <CiCircleCheck  className="text-[#065b89] text-sm" />
      {tag}
    </span>
  ))}
</div>

              
            <div className="flex flex-wrap gap-2 ">
  {job.salary.map((sal, i) => (
    <span
      key={i}
      className="text-black font-Manrope text-xs font-medium mt-3 rounded-md flex items-center gap-1"
    >
      <CiCircleCheck className="text-[#065b89] text-sm" />
      {sal}
    </span>
  ))}
</div>


              <button 
               onClick={() => {
    setSelectedJob(job);
    setShowForm(true);
  }}
              className="bg-[#00669E] text-white flex cursor-pointer p-3 gap-2 w-full py-2 rounded-md text-sm font-medium hover:bg-[#005ea6] transition justify-between mt-7  group-hover:bg-black group-hover:text-white
  active:bg-black active:text-white">
                Apply Now <ArrowUpRight size={16} />
              </button>

 

            </div>
          ))}
        </div>
{showForm && (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
    
    <div className="bg-white w-full max-w-4xl rounded-xl p-8 shadow-xl max-h-[90vh] overflow-y-auto relative">

      {/* CLOSE BUTTON */}
      <button
        onClick={() => setShowForm(false)}
        className="absolute right-4 top-4 text-gray-600 hover:text-black text-2xl"
      >
        ✕
      </button>

      {/* Heading */}
      <h2 className="text-2xl font-semibold mb-1 text-[#003459]">
        {selectedJob?.title}
      </h2>
      <p className="text-gray-500 mb-6">{selectedJob?.location} — {selectedJob?.type}</p>

      {/* FORM */}
      <form className="space-y-4">

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded-md"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="email"
            placeholder="Email Address"
            className="border p-3 rounded-md"
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded-md"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select className="border p-3 rounded-md">
            <option>State</option>
          </select>

          <select className="border p-3 rounded-md">
            <option>City</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Education"
            className="border p-3 rounded-md"
          />
          <input
            type="text"
            placeholder="Work Experience"
            className="border p-3 rounded-md"
          />
        </div>

        <textarea
          placeholder="Additional Information"
          rows="4"
          className="w-full border p-3 rounded-md"
        ></textarea>

        <div>
          <label className="block font-medium mb-1">Upload Resume</label>
          <input type="file" className="w-full border p-3 rounded-md" />
        </div>

        <button
          type="submit"
          className="bg-[#003459] w-full text-white py-3 rounded-md font-medium hover:bg-[#022c5a] transition"
        >
          Submit Application
        </button>

      </form>
    </div>
  </div>
)}


      </section>

      {/* Blue Apply Section */}
      <section className="w-full flex justify-center items-center px-10 md:px-38 mb-3">
        <div
          className="w-full h-[260px] rounded-3xl p-10 md:p-14 flex flex-col md:flex-row items-center justify-between text-white relative overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${Carrersection})` }}
        >
          <div className="absolute inset-0 bg-[#0071B8]/80 rounded-3xl" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-2xl md:text-4xl font-medium font-Manrope mb-4">
              Didn’t find a match in our current openings?
            </p>
            <p className="text-base md:text-md font-Manrope font-light leading-9">
              Submit your resume and let us know your interests. We’ll contact
              you when a suitable position becomes available.
            </p>
          </div>

          <div className="relative z-10 mt-8 md:mt-0">
            <div className="flex flex-col items-center justify-center bg-white text-[#0071B8] w-[120px] h-[120px] rounded-full shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer">
              <ArrowUpRight size={28} />
              <span className="text-sm text-black font-semibold mt-1">Apply Now</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-[#F1F1F1] mt-16 py-16 px-6 md:px-16 text-center">
        <div className="mb-12">
          <span className="bg-[#00669E] text-white text-xs font-medium px-4 py-2 rounded-md uppercase leading-9">
            Careers at Niran
          </span>
          <h3 className="text-3xl md:text-[33px] font-[600] font-Manrope text-gray-900 mt-2 leading-9">
            Work With Us
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3 text-sm md:text-base leading-7">
            Join an innovative team committed to advancing filtration technology
            and making a difference in global safety and quality.
          </p>
        </div>

        {/* Image Carousel */}
        <div className="w-full mx-auto rounded-2xl overflow-hidden shadow-sm mb-11">
          <img
            src={images[current]}
            alt="Team discussion"
            className="w-full h-[440px] object-cover transition-all duration-700 ease-in-out"
          />
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-6 w-full">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-md transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-78 object-cover"
                />
                <button className="absolute inset-0 flex justify-center items-center">
                  <div className="w-12 h-12 rounded-full bg-white shadow flex justify-center items-center hover:scale-105 transition-transform">
                    <Play className="text-black w-5 h-5" />
                  </div>
                </button>
              </div>

              <div className="p-4     ">
                <h3 className="text-base font-semibold text-gray-900">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Careerpage;
