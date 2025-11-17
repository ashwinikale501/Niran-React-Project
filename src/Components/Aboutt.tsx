
import React from 'react';
import { FaBullseye, FaHandshake } from 'react-icons/fa';

const GuidingPrinciples = () => {
  return (
    <section className="bg-blue-900 text-white px-4 py-12 md:px-16 lg:px-24">
    
      <div className="text-center mb-12">
        <h2 className="text-xl md:text-2xl font-semibold tracking-wide uppercase">Our Guiding Principles</h2>
        <h3 className="text-2xl md:text-3xl font-bold mt-2">Mission Vision & Values</h3>
        <p className="mt-4 text-sm md:text-base text-blue-200 max-w-3xl mx-auto">
          Guided by purpose and principles, we create filtration solutions that elevate quality, inspire trust, and advance a safer, sustainable world.
        </p>
      </div>

      <div className="mb-12">
        <h4 className="text-xl font-semibold mb-4">Our Mission</h4>
        <ul className="list-disc list-inside space-y-2 text-blue-100">
          <li>Prioritize work of the employees to get the best results.</li>
          <li>Ensure that we have the best in class productivity.</li>
          <li>Make our products available in all the markets at all times.</li>
          <li>To have products / technology ahead of demand and fit in time.</li>
          <li>Use TOC principles as the only way of managing the organization.</li>
        </ul>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="flex items-center space-x-4">
          <FaBullseye className="text-4xl text-blue-300" />
          <h4 className="text-xl font-semibold">Our Vision</h4>
        </div>

        
        <div className="flex items-center space-x-4">
          <FaHandshake className="text-4xl text-blue-300" />
          <h4 className="text-xl font-semibold">Our Values</h4>
        </div>
      </div>
    </section>
  );
};

export default GuidingPrinciples;
