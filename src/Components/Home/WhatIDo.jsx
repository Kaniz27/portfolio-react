// WhatIDo.jsx
import React from "react";
import { FaReact, FaNodeJs, FaFigma, FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router";

const WhatIDo = () => {
  const navigate = useNavigate();
  const cardData = [
    {
      title: "Frontend Development",
      skills: "React • Next • Tailwind CSS",
      icon: <FaReact size={50} className="text-yellow-400 mb-4" />,
    },
    {
      title: "Backend Development",
      skills: "Node.js • Express • MongoDB",
      icon: <FaNodeJs size={50} className="text-yellow-400 mb-4" />,
    },
    {
      title: "UI/UX Design",
      skills: "Figma • Adobe XD • Canva",
      icon: <FaFigma size={50} className="text-yellow-400 mb-4" />,
    },
  ];

  return (
    <section className="px-10 py-16 bg-black text-white">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center mb-4">
        <span className="text-yellow-400 font-satisfy">What I Do</span> Best
      </h2>
      <p className="text-center max-w-2xl mx-auto mb-12">
        I work with modern web stacks, crafting top‑tier frontend, backend, and design solutions that delight users and scale with purpose.
      </p>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-between gap-6 mb-12">
        {cardData.map((card, idx) => (
          <div
            key={idx}
            className="flex-1 p-6 rounded-lg bg-black shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl"
          >
            <div className="flex flex-col items-center text-center">
              {card.icon}
              <h3 className="text-2xl font-semibold mb-2 text-yellow-400">{card.title}</h3>
              <p className="mb-4">{card.skills}</p>

              {/* Skill bar */}
              <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
                <div className="h-3 rounded-full bg-yellow-400 transition-all duration-300 hover:w-full" style={{ width: "80%" }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Learn More Button */}
      <div className="flex justify-center">
        <button  onClick={() => navigate("/about")} className="flex items-center gap-2 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-500 hover:scale-105 transition-transform duration-300">
          Learn More About Me <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default WhatIDo;
