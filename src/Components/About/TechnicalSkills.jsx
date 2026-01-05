// TechnicalSkills.jsx
import React from "react";

const skills = [
  { name: "HTML5", percent: 95 },
  { name: "CSS3", percent: 90 },
  { name: "JavaScript", percent: 95 },
  { name: "React", percent: 90 },
  { name: "Firebase", percent: 95 },
  { name: "Tailwind CSS", percent: 95 },
  { name: "Next.js", percent: 95 },
  { name: "Express.js", percent: 95 },
  
];

const TechnicalSkills = () => {
  // Divide skills into two halves for two columns
  const half = Math.ceil(skills.length / 2);
  const firstHalf = skills.slice(0, half);
  const secondHalf = skills.slice(half);

  return (
    <section className="px-10 py-16 bg-black text-white">
      {/* Heading */}
      <h2 className="text-4xl font-bold  font-satisfy text-yellow-400 text-center mb-4">
        Technical Skills
      </h2>
      <p className="text-center text-gray-300 mb-12">
        A glimpse at the tech stack that powers my projects.
      </p>

      {/* Skills Flex */}
      <div className="flex flex-col md:flex-row justify-between gap-8">
        {/* First Column */}
        <div className="flex-1 flex flex-col gap-6">
          {firstHalf.map((skill, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className="w-full bg-gray-800 h-3 rounded-full">
                <div
                  className="h-3 rounded-full bg-yellow-400 transition-all duration-500"
                  style={{ width: `${skill.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Column */}
        <div className="flex-1 flex flex-col gap-6">
          {secondHalf.map((skill, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1">
                <span>{skill.name}</span>
                <span>{skill.percent}%</span>
              </div>
              <div className="w-full bg-gray-800 h-3 rounded-full">
                <div
                  className="h-3 rounded-full bg-yellow-400 transition-all duration-500"
                  style={{ width: `${skill.percent}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;
