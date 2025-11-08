// ContactSection.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const ContactSection = () => {
  return (
    <section className="px-10 py-16 bg-black text-white">
      <div className="flex flex-col md:flex-row justify-between gap-8">

        {/* 1️⃣ Let's Start Div */}
        <div className="flex-1 bg-gray-900 p-8 rounded-lg">
          <h2 className="text-4xl font-bold text-yellow-400 mb-4">
            Let's Start a Conversation
          </h2>
          <p className="text-gray-300 mb-6">
            Whether you have a project in mind, want to collaborate, or just want to say hello — I'd love to hear from you.
          </p>

          <div className="mb-4">
            <p className="font-semibold">Email:</p>
            <p>Kanis Fatema's mail</p>
          </div>

          <div className="mb-4">
            <p className="font-semibold">Location:</p>
            <p>Dhaka, Bangladesh</p>
          </div>

          <div className="mb-4">
            <p className="font-semibold">Follow Me:</p>
            <div className="flex gap-4 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="text-xl text-yellow-400 hover:text-pink-500 transition" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="text-xl text-yellow-400 hover:text-pink-500 transition" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="text-xl text-yellow-400 hover:text-pink-500 transition" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="text-xl text-yellow-400 hover:text-pink-500 transition" />
              </a>
            </div>
          </div>
        </div>

        {/* 2️⃣ Send Me a Message Form */}
        <div className="flex-1 bg-gray-900 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Send Me a Message</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter your name"
              className="p-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <input
              type="text"
              placeholder="Enter your subject"
              className="p-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            />
            <textarea
              placeholder="Your message here..."
              rows="5"
              className="p-3 rounded-md bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-md hover:bg-yellow-500 hover:scale-105 transition-transform duration-300"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactSection;
