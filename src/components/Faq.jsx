import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const FaqItem = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-400 mb-2">
      <button
        className="w-full text-left font-normal py-2 px-4 flex justify-between items-center focus:outline-none transition-all bg-white rounded-lg hover:bg-gray-200"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={`content-${title.replace(/\s+/g, "-").toLowerCase()}`}
      >
        {title}
        {isOpen ? (
          <FiChevronUp className="text-gray-500 text-xl" />
        ) : (
          <FiChevronDown className="text-gray-500 text-xl" />
        )}
      </button>
      {isOpen && (
        <div
          className="py-2 px-4 bg-white text-blue-700"
          id={`content-${title.replace(/\s+/g, "-").toLowerCase()}`}
        >
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

const Faq = () => {
  const faqData = [
    {
      title: "What is soft minds object?",
      content:
        "It is a community of active persons interested to get society problems solving.",
    },
    {
      title: "What happens once I become member?",
      content: "You'll have full right on community activities.",
    },
    {
      title: "What should I expect about the community?",
      content: "You can share your ideas, opinions and concerns.",
    },
    {
      title: "What is about member's financial contribution?",
      content: "The member financial contribuition is voluntary and optional.",
    },
  ];

  return (
    <div className="mx-auto">
      <h3 className="text-xl lg:text-2xl font-medium mb-4 text-center">
        Frequently Asked Questions
      </h3>
      {faqData.map((faq, index) => (
        <FaqItem key={index} title={faq.title} content={faq.content} />
      ))}
    </div>
  );
};

export default Faq;
