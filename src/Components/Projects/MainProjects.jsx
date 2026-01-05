import React, { useEffect, useState } from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const MainProjects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("/projects.json", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load projects.json");
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
        }
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-12">
      <div className="flex flex-col gap-10">
        {projects.map((p, index) => (
          <div
            key={p.id}
            className="flex flex-col md:flex-row bg-gray-900 border-2 border-yellow-400 rounded-2xl overflow-hidden shadow-xl"
          >
            {/* Image */}
            <div className="relative w-full md:w-1/2 h-64 md:h-80 border-b-2 md:border-b-0 md:border-r-2 border-yellow-400">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
              />

              {/* Featured */}
              {index < 2 && (
                <span className="absolute top-4 left-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  Featured
                </span>
              )}
            </div>

            {/* Content */}
            <div className="w-full md:w-1/2 p-6 flex flex-col justify-between text-white">
              <div>
                <h3 className="text-2xl font-bold text-yellow-300 mb-1">
                  {p.title}
                </h3>
                <p className="italic opacity-80 mb-2">{p.subtitle}</p>
                <p className="mb-4">{p.description}</p>

                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs border border-yellow-400 px-2 py-1 rounded-full text-yellow-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-4">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-yellow-400 px-4 py-2 rounded-md text-yellow-400 hover:bg-yellow-400 hover:text-black transition"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-yellow-400 px-4 py-2 rounded-md text-yellow-400 hover:bg-yellow-400 hover:text-black transition"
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
