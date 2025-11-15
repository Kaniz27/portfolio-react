import React, { useEffect, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const MainProjects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/projects.json")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12 py-12">
      <div className="flex flex-col gap-8">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex flex-col md:flex-row justify-between items-stretch md:items-center bg-gray-900 border-2 border-yellow-400 rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Image section */}
            <div className="w-full md:w-1/2 h-64 sm:h-72 md:h-80 lg:h-96 relative overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-yellow-400">
              <img
                src={
                  p.image ||
                  "https://via.placeholder.com/500x300?text=Project+Image"
                }
                alt={p.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <h3 className="text-xl sm:text-2xl font-bold text-yellow-400 text-center px-2">
                  {p.title}
                </h3>
              </div>
            </div>

            {/* Text section */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between text-white">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-yellow-300">
                  {p.title}
                </h3>
                <p className="text-sm sm:text-base italic opacity-80 mb-2">
                  {p.subtitle}
                </p>
                <p className="text-sm sm:text-base mb-4">{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs sm:text-sm border border-yellow-400 px-2 py-1 rounded-full text-yellow-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 border border-yellow-400 px-4 py-2 rounded-md text-yellow-400 transition-all duration-300 hover:bg-yellow-400 hover:text-black transform hover:scale-105"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 border border-yellow-400 px-4 py-2 rounded-md text-yellow-400 transition-all duration-300 hover:bg-yellow-400 hover:text-black transform hover:scale-105"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MainProjects;
