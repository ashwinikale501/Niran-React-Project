// NiranAbout.tsx
import React from 'react';

const NiranAbout = () => {
  return (
    <section className="bg-white text-gray-800 px-6 py-12 md:flex md:gap-10 md:px-16">
   
      <div className="md:w-1/2 space-y-6">
        <div className="space-y-4">
          <img src="/images/team-meeting.jpg" alt="Team Meeting" className="rounded-lg shadow-md" />
          <img src="/images/lab-research.jpg" alt="Lab Research" className="rounded-lg shadow-md" />
        </div>
        <div className="bg-red-600 text-white text-center py-6 px-4 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold">100% Client Satisfaction</h3>
        </div>
      </div>

     
      <div className="md:w-1/2 space-y-6 mt-10 md:mt-0">
        <h2 className="text-3xl font-bold text-red-600">ABOUT OUR COMPANY</h2>
        <h3 className="text-xl font-semibold text-gray-700">Smart Filtration, Proven Quality, & Reliable Service</h3>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src="/icons/filtration-icon.svg" alt="Filtration Icon" className="w-6 h-6" />
            <span className="font-medium">NIRAN Sets Industry Standards in Filtration</span>
          </div>
          <div className="flex items-center gap-3">
            <img src="/icons/mission-icon.svg" alt="Mission Icon" className="w-6 h-6" />
            <span className="font-medium">Our Mission Is To Safeguard Your Progress</span>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          Niran is a specialized brand offering advanced filtration solutions for the Food & Beverage and Pharmaceutical industries, designed to meet the highest standards of quality, safety, and performance.
        </p>
        <p className="text-sm leading-relaxed text-gray-600">
          Backed by the strong legacy of Fleetguard Filters Private Limited (FFPL), a leader in filtration since 1987, NIRAN draws upon two decades of expertise in domestic and international markets...
        </p>
        <p className="text-sm leading-relaxed text-gray-600">
          Now, with NIRAN, this proven experience and commitment to service are being extended to new industries, ensuring trusted filtration solutions across critical applications.
        </p>
      </div>
    </section>
  );
};

export default NiranAbout;
