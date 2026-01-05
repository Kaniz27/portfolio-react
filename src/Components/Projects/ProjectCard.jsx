// ProjectCard.jsx
import React from "react";
import { FaGithub } from "react-icons/fa";

const ProjectCard = () => {
  return (
    <section className="bg-yellow-400 text-black py-16 px-6 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-gray-900 text-white rounded-2xl shadow-xl p-10 flex flex-col items-center text-center transform transition-all duration-300 hover:scale-[1.02]">
        
        {/* Heading */}
        <h2 className="text-3xl font-satisfy sm:text-4xl md:text-5xl font-bold mb-4 text-yellow-400">
          Have a Project in Mind?
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8">
          I'm always excited to take on new challenges and bring innovative ideas to life.
          Let's collaborate and create something amazing together.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {/* Start Project Button */}
          <button className="px-6 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-300 hover:scale-105 transition-transform duration-300">
            🚀 Start a Project
          </button>

          {/* GitHub Button */}
          <a
            href="https://github.com/kaniz27"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-yellow-400 text-yellow-400 font-semibold rounded-lg hover:bg-yellow-400 hover:text-gray-900 hover:scale-105 transition-transform duration-300"
          >
            <FaGithub className="text-xl" />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectCard;
