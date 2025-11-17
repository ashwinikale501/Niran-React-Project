import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is the warranty period for your products?",
    answer:
      "Our products come with a standard 1-year warranty, covering manufacturing defects.",
  },
  {
    question: "What is the warranty period for your products?",
    answer:
      "All products are tested before dispatch. Warranty applies only to defects found during usage.",
  },
  {
    question: "What is the warranty period for your products?",
    answer:
      "You can request warranty service by contacting our support team with the product invoice.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-10  px-4 md:px-8 lg:px-18 my-8 ">
      <p className="text-4xl font-[600] font-Manrope  text-gray-900 mb-8">FAQ’s</p>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg  text-[10px] shadow"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center p-4 text-left"
            >
              <span className="text-[14px] font-Manrope font-[500] text-black">
                {faq.question}
              </span>

              <ChevronDown
                size={20}
                className={`text-gray-700 transition-transform ${
                  openIndex === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Answer */}
            {openIndex === index && (
              <div className="px-5 pb-5 text-gray-600 text-[15px] leading-7">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
