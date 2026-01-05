import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { FaLinkedinIn, FaGithub, FaTwitter, FaFacebookF } from "react-icons/fa";
import kanizimage from "../../assets/kaniz2 (2).jpg";
import AboutSection from "../About/AboutSection";


const Hero = () => {
  const navigate = useNavigate();

  const fullText = "Frontend Developer & Creative UI/UX Designer ";
  const fixedText = "Passionate ";

  const [displayedText, setDisplayedText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const speed = deleting ? 30 : 100;
    const timer = setTimeout(() => {
      if (!deleting) {
        if (index < fullText.length) {
          setDisplayedText(fullText.slice(0, index + 1));
          setIndex(index + 1);
        } else {
          setDeleting(true);
        }
      } else {
        if (index > 0) {
          setDisplayedText(fullText.slice(0, index - 1));
          setIndex(index - 1);
        } else {
          setDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [index, deleting]);

  const handleViewWork = () => navigate("/projects");

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center py-10">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center justify-between px-6 sm:px-10 md:px-20 gap-10">
        {/* Text Content */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold leading-snug">
            <span style={{ fontSize: "2.5rem" }}>Hello, I’m</span>{" "}
            <span
              style={{
                fontFamily: "'Satisfy', cursive",
                fontSize: "5rem",
                color: "#facc15",
              }}
            >
              Kanis Fatema
            </span>
          </h1>

          {/* Animated Marquee */}
          <div className="overflow-hidden whitespace-nowrap py-0">
            <p
              className="text-2xl sm:text-3xl text-white px-0"
              style={{ fontFamily: "'Satisfy', cursive" }}
            >
              <span className="text-yellow-500">{fixedText}</span>
              {displayedText}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-4">
            <button
              onClick={handleViewWork}
              className="bg-yellow-500 hover:bg-yellow-400 transition-colors duration-300 px-6 py-2 rounded font-semibold w-48 sm:w-auto"
            >
              View My Work ➔
            </button>
            <a
              href="/Simple Professional CV Resume (1).jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white hover:bg-white hover:text-gray-900 transition-colors duration-300 px-6 py-2 rounded font-semibold flex items-center justify-center gap-2 w-48 sm:w-auto"
            >
              👁 View Resume
            </a>
          </div>
        </div>

        {/* Image & Socials */}
        <div className="w-full md:w-1/2 flex flex-col items-center gap-6">
          <div className="relative">
            <img
              src={kanizimage}
              alt="Kanis Fatema"
              className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full object-cover border-4 border-yellow-500 shadow-[0_0_20px_#FFD700] hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Social Icons */}
          <div className="flex gap-5 sm:gap-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedinIn className="text-yellow-500 hover:text-blue-700 text-2xl sm:text-3xl cursor-pointer transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="text-yellow-500 hover:text-gray-500 text-2xl sm:text-3xl cursor-pointer transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="text-yellow-500 hover:text-sky-400 text-2xl sm:text-3xl cursor-pointer transition-transform duration-300 hover:scale-125" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-yellow-500 hover:text-blue-600 text-2xl sm:text-3xl cursor-pointer transition-transform duration-300 hover:scale-125" />
            </a>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default Hero;
