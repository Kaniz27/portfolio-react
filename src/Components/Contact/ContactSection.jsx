// ContactSection.jsx
import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // এখানে তুমি backend API কল করতে পারো বা শুধু alert দেখাতে পারো
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="px-6 md:px-10 py-16 bg-black text-white">
      <div className="flex flex-col md:flex-row justify-between gap-8">

        {/* 1️⃣ Let's Start Div */}
        <div className="flex-1 bg-gray-900 p-8 rounded-xl shadow-lg">
          <h2 className="text-4xl font-bold text-yellow-400 mb-4">
            Let's Start a Conversation
          </h2>
          <p className="text-gray-300 mb-6">
            Whether you have a project in mind, want to collaborate, or just want to say hello — I'd love to hear from you.
          </p>

          <div className="mb-4">
            <p className="font-semibold text-yellow-400">Email:</p>
            <p className="text-gray-300">kanis@example.com</p>
          </div>

          <div className="mb-4">
            <p className="font-semibold text-yellow-400">Location:</p>
            <p className="text-gray-300">Dhaka, Bangladesh</p>
          </div>

          <div className="mb-4">
            <p className="font-semibold text-yellow-400">Follow Me:</p>
            <div className="flex gap-4 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <FaFacebookF className="text-xl text-yellow-400 hover:text-pink-500 transition-colors duration-300" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="text-xl text-yellow-400 hover:text-pink-500 transition-colors duration-300" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="text-xl text-yellow-400 hover:text-pink-500 transition-colors duration-300" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <FaLinkedinIn className="text-xl text-yellow-400 hover:text-pink-500 transition-colors duration-300" />
              </a>
            </div>
          </div>
        </div>

        {/* 2️⃣ Send Me a Message Form */}
        <div className="flex-1 bg-gray-900 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-yellow-400 mb-6">Send Me a Message</h2>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              className="p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
            />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
            />
            <input
              type="text"
              name="subject"
              placeholder="Enter your subject"
              value={formData.subject}
              onChange={handleChange}
              className="p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
            />
            <textarea
              name="message"
              placeholder="Your message here..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
              className="p-3 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300"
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
