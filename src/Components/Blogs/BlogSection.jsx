// BlogSection.jsx
import React, { useState, useEffect } from "react";

const BlogSection = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    fetch("/blogs.json")
      .then((res) => res.json())
      .then((data) => setBlogs(data))
      .catch((err) => console.error("Error fetching blogs:", err));
  }, []);

  return (
    <section className="px-10 py-16 bg-black text-white">
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 mx-auto container px-24 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-gray-900 p-6 rounded-lg shadow-lg flex flex-col items-center text-center border-2 border-yellow-400 hover:scale-105 transition-transform duration-300"
          >
            <div className="text-5xl mb-4">{blog.icon}</div>
            <h3 className="text-2xl font-semibold mb-2 text-yellow-400">
              {blog.title}
            </h3>
            <p className="text-gray-400 text-sm mb-4">{blog.date}</p>
            <p className="text-gray-300 mb-6">{blog.description}</p>
            <a
              href={blog.link}
              className="px-6 py-2 bg-yellow-400 text-black rounded-md hover:bg-yellow-500 transition"
            >
              Read More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
