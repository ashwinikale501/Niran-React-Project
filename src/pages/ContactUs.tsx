import React from 'react'

      import { Image } from 'primereact/image';
      import Aboutimg from'../assets/Images/Aboutimg.jpg'
      import { Send, Phone, Mail, MessageCircle } from "lucide-react";
      import Contactimg from'../assets/Images/Contactimg.jpg'
     
const ContactUs = () => {
  return (
    <div>
    
      
        return (
            <div className='min-h-screen'>
          <section className="relative w-full h-[500px] md:h-[400px] overflow-hidden">
        
            <Image
              src={Aboutimg} 
              alt="Team collaboration"
              className="absolute inset-0 w-full h-full object-cover "
            />
      
            
            <div className="absolute inset-0 bg-opacity-80 z-10" />
      
            <div className="relative z-20 flex flex-col justify-center h-full px-6 md:px-20 text-white mt-9 ">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 uppercase">Contact Us</h2>
              <p className="text-md md:text-base text-gray-300">/ Contact Us</p>
            </div>
          </section>
          <section className="bg-white px-2 py-5 md:px-10 lg:px-18">
     
      <div className="text-center mt-9">
        <button className="bg-[#00669E] text-white text-xs font-[450] px-4 py-2 rounded-sm">
          GET IN TOUCH
        </button>
        <h3 className="text-3xl md:text-4xl font-[600] text-gray-900 mt-4 mb-2">
          Contact Us
        </h3>
        <p className="text-gray-600 max-w-2xl mx-auto text-[16px] ">
          We're here to answer your questions, provide technical support, and
          help you find the perfect filtration solutions.
        </p>
      </div>

    
<div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">

  <div className="bg-[#F6F6F6] rounded-xl p-6 md:p-8 flex-1 shadow-sm">
    <form className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#FFFFFF]">
      
        <input type="text" placeholder="First Name" className="w-full  border border-gray-300 text-xs font-[500] rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]" />
        <input type="text" placeholder="Last Name" className="w-full border border-gray-300 text-xs font-[500] rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]" />
        <input type="email" placeholder="Email Address" className="w-full border border-gray-300 text-xs font-[500] rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]" />
        <input type="text" placeholder="Phone Number" className="w-full border border-gray-300 text-xs font-[500]rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]" />
        <input type="text" placeholder="City" className="w-full border border-gray-300 text-xs font-[500] rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]" />
        <select className="w-full border border-gray-300 text-xs font-[500] rounded-md p-3 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]">
          <option className='  text-xs font-[500] border-gray-300'>State</option>
          <option>Maharashtra</option>
          <option>Gujarat</option>
          <option>Delhi</option>
        </select>
      </div>

      <textarea
        placeholder="Message"
        className="w-full border bg-[#FFFFFF] border-gray-300 text-xs font-[500] rounded-md p-3 h-32 font-['Plus Jakarta Sans'] focus:outline-none focus:ring-2 focus:ring-[#0C8CE9]"
      ></textarea>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 mt-8 font-['Plus Jakarta Sans'] bg-[#00669E] text-white text-md font-medium px-5 py-2 rounded-md hover:bg-[#0075c4] transition"
      >
        Send Message <Send size={16} />
      </button>
    </form>
  </div>

 
  <div className="bg-[#000A10] text-white rounded-xl overflow-hidden flex-1 shadow-md flex flex-col">
    <div className="p-6 md:p-8 flex-grow">
      <h3 className="text-md font-[500] mb-2">Address</h3>
      <p className="text-gray-300 text-xs mb-4">
        2972 Westheimer Rd, Santa Ana, Illinois 85486
      </p>
      <hr className="border-gray-600 mb-4" />

      <h3 className="text-md font-[550] mb-3">Get In Touch</h3>
      <div className="flex flex-col gap-4 text-md">
        <div className="flex">
          <div className='justify-between flex '>
        <div className="flex items-center gap-1">
  <Phone size={14} className="text-[#009DF3] mb-4" />
  <p className=' text-xs'>
    Contact
    <span className="block  text-xs mt-1">(217) 555-0113</span>
  </p>
</div>

          <div className="flex items-center gap-1 ">
            <MessageCircle size={14} className="text-[#009DF3]  mb-5 ml-30" />
            <p className=' text-xs'>Whatsapp<br/>
            <span className='mr-9  text-xs'>+91 9876543210</span></p>
          </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Mail size={14} className="text-[#009DF3] mb-4" />
             <p className=' text-xs '>Email<br/>
          <span>niranenterprises@gmail.com</span></p>
        </div>
      </div>
    </div>

    <Image src={Contactimg} alt="Office" className="w-full h-62 object-cover" />
  </div>
</div>

    </section>



<div className="w-full h-[420px] px-2  py-5 md:px-10 lg:px-18 mt-8 ">
  <iframe
    title="Google Map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.155319265546!2d-122.41941508468116!3d37.77492927975983!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c5b1e1a77%3A0x7a1d730f0a09b9e3!2sSanta%20Ana%2C%20California!5e0!3m2!1sen!2sin!4v1696342075780!5m2!1sen!2sin"
    width="100%"
    height="100%"
   
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="rounded-lg border-0"
  ></iframe>
</div>



    </div>
    </div>
  )
}

export default ContactUs
