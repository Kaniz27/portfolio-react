// AboutSection.jsx
import React from "react";
import { useNavigate } from "react-router";
import { FaHeart } from "react-icons/fa";
import TechnicalSkills from "./TechnicalSkills";
import kanizimage from "../../assets/kaniz2 (1).jpg";
import image1 from "../../assets/img1.jpg";
import image2 from "../../assets//img2.jpg";
import image3 from "../../assets/img3.jpg";
import image4 from "../../assets/img4.jpg";

const AboutSection = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/contact");
  };

  const smallImages = [image1, image2, image3, image4];

  return (
    <section className="md:px-10 py-12 md:py-16 bg-black text-white">
      <div className="flex flex-col md:flex-row px-6 md:px-24 mx-auto container justify-between items-center gap-10 md:gap-16">
        {/* 1️⃣ About Me Text */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-400 mb-6">
            About Me
          </h2>

          <p className="text-lg sm:text-xl md:text-2xl py-3 leading-relaxed">
            Assalamualaikum, I'm{" "}
            <span className="text-yellow-400 font-bold">Kanis</span>. I'm a
            passionate and curious web developer who's been learning and
            building for about a year now.
          </p>

          <p className="mb-6 text-gray-300 text-base sm:text-lg md:text-[16px] leading-relaxed">
            My web development journey started as a curiosity for creating
            things online. Over time, I explored HTML, CSS, and JavaScript, and
            gradually moved to modern frameworks like React and Vue. 
          </p>
          <p className="py-6 text-gray-300 text-base sm:text-lg md:text-[16px] leading-relaxed">I enjoy
            crafting interactive, responsive, and visually engaging web
            applications. Each project taught me new skills and strengthened my
            problem-solving abilities. My passion lies in building applications
            that solve real problems and delight users. Step by step, I am
            continuously evolving as a Frontend Developer.</p>

          <div className="flex justify-center md:justify-start">
            <button
              onClick={handleButtonClick}
              className="flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-3 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-500 hover:scale-105 transition-all duration-300"
            >
              Let&apos;s Collaborate <FaHeart className="text-white" />
            </button>
          </div>
        </div>

        {/* 2️⃣ Main Image + 4 Card Images */}
        <div className="flex-1 flex flex-col items-center md:items-start gap-6">
          {/* Main Image */}
          <img
            src={kanizimage}
            alt="About Me"
            className="w-64 ml-10 sm:w-72 md:w-80 lg:w-96 rounded-lg border-4 border-yellow-400 shadow-[0_0_20px_#FFD700] transition-transform duration-300 hover:scale-105 cursor-pointer"
            onClick={handleButtonClick}
          />

          {/* 4 Small Images as Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 w-full">
            {smallImages.map((img, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-lg border-2 border-yellow-400 overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Extra ${index + 1}`}
                  className="w-full h-32 sm:h-36 object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Section */}
      <div className="mt-16">
        <TechnicalSkills />
      </div>
    </section>
  );
};

export default AboutSection;
